'use client';

import { useState } from 'react';
import { FileText, Lock, RotateCcw } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { POLICIES } from '@/lib/data';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'privacy', label: 'Privacy policy', icon: Lock },
  { id: 'terms', label: 'Terms of sale', icon: FileText },
  { id: 'returns', label: 'Returns & refunds', icon: RotateCcw },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function PoliciesPage() {
  const [tab, setTab] = useState<TabId>('privacy');
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Policies"
        description="How we handle your data, your order, and anything you send back to us."
        crumbs={[{ label: 'Policies' }]}
      />

      <div className="shell py-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Policies" className="lg:col-span-4">
            <ul className="flex gap-2 overflow-x-auto lg:sticky lg:top-28 lg:flex-col lg:gap-1 lg:overflow-visible">
              {TABS.map(({ id, label, icon: Icon }) => (
                <li key={id} className="flex-none lg:flex-auto">
                  <button
                    type="button"
                    onClick={() => setTab(id)}
                    aria-current={tab === id ? 'page' : undefined}
                    className={cn(
                      'flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-5 py-3.5 text-left text-[0.9375rem] font-medium transition-colors',
                      tab === id
                        ? 'bg-ink-900 text-surface'
                        : 'text-ink-700 hover:bg-ink-900/[0.05]'
                    )}
                  >
                    <Icon size={17} strokeWidth={1.9} className="flex-none" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <article className="lg:col-span-8">
            <div className="rounded-panel bg-surface p-8 shadow-card lg:p-12">
              <h2 className="font-display text-title text-ink-900">{active.label}</h2>
              <p className="mt-2 text-sm text-ink-400">Last updated 1 July 2026</p>
              <div className="prose-otteez mt-8">
                <p>{POLICIES[tab]}</p>
                <p>
                  If anything here is unclear, contact us before placing your order and we&apos;ll
                  walk you through it. Nothing in this policy limits your rights under Nigerian
                  consumer protection law.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
