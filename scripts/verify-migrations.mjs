/**
 * Runs the SQL migrations against an in-process Postgres (PGlite) so schema
 * errors surface here rather than against the live database.
 *
 * Supabase provides `auth.users`, `auth.uid()` and the `authenticated`/`anon`
 * roles; PGlite does not, so they are shimmed below. The shim exists only to
 * let the migrations parse and execute — it is not a behavioural stand-in for
 * Supabase Auth.
 *
 *   node scripts/verify-migrations.mjs
 */
import { PGlite } from '@electric-sql/pglite';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const MIGRATIONS_DIR = path.join(process.cwd(), 'supabase', 'migrations');

const SUPABASE_SHIM = `
  create schema if not exists auth;

  create table if not exists auth.users (
    id uuid primary key default gen_random_uuid(),
    email text unique,
    raw_user_meta_data jsonb default '{}'::jsonb,
    created_at timestamptz not null default now()
  );

  -- Overridden per-test to simulate a signed-in caller.
  create or replace function auth.uid() returns uuid
    language sql stable as $shim$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $shim$;

  do $shim$ begin
    if not exists (select 1 from pg_roles where rolname = 'authenticated') then
      create role authenticated;
    end if;
    if not exists (select 1 from pg_roles where rolname = 'anon') then
      create role anon;
    end if;
    if not exists (select 1 from pg_roles where rolname = 'service_role') then
      create role service_role;
    end if;
  end $shim$;
`;

const db = new PGlite();
let failures = 0;

async function run(label, sql) {
  try {
    await db.exec(sql);
    console.log(`  ok    ${label}`);
  } catch (error) {
    failures += 1;
    console.log(`  FAIL  ${label}`);
    console.log(`        ${error.message.split('\n').join('\n        ')}`);
  }
}

console.log('\nPreparing Supabase shim (auth schema, roles)…');
await run('shim', SUPABASE_SHIM);

console.log('\nApplying migrations…');
const files = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith('.sql')).sort();

for (const file of files) {
  const sql = await readFile(path.join(MIGRATIONS_DIR, file), 'utf8');
  await run(file, sql);
}

if (failures === 0) {
  console.log('\nInspecting result…');
  const tables = await db.query(`
    select table_name from information_schema.tables
    where table_schema = 'public' order by table_name
  `);
  const routines = await db.query(`
    select routine_name from information_schema.routines
    where routine_schema = 'public' order by routine_name
  `);
  const policies = await db.query(`select count(*)::int as n from pg_policies where schemaname = 'public'`);
  const rlsOff = await db.query(`
    select c.relname from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity
    order by c.relname
  `);

  console.log(`  tables   (${tables.rows.length}): ${tables.rows.map((r) => r.table_name).join(', ')}`);
  console.log(`  routines (${routines.rows.length}): ${routines.rows.map((r) => r.routine_name).join(', ')}`);
  console.log(`  policies: ${policies.rows[0].n}`);
  console.log(
    rlsOff.rows.length
      ? `  RLS DISABLED ON: ${rlsOff.rows.map((r) => r.relname).join(', ')}`
      : '  RLS enabled on every public table'
  );
}

await db.close();
console.log(failures === 0 ? '\nMigrations applied cleanly.\n' : `\n${failures} migration(s) failed.\n`);
process.exit(failures === 0 ? 0 : 1);
