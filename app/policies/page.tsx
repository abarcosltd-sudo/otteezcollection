'use client';

import { useState } from 'react';
import { BackBar } from '@/components/navigation/BackBar';
import { POLICIES } from '@/lib/data';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'privacy', label: 'Privacy' },
  { id: 'terms', label: 'Terms' },
  { id: 'returns', label: 'Returns' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function PoliciesPage() {
  const [tab, setTab] = useState<TabId>('privacy');

  return (
    <div>
      <BackBar title="Policies" />
      <div className="flex gap-4 border-b border-line/70 px-[18px]">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              'border-b-2 py-2.5 text-[12px]',
              tab === t.id ? 'border-terracotta font-bold' : 'border-transparent text-ink/50'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="px-[18px] py-4 text-[12px] leading-relaxed">{POLICIES[tab]}</p>
    </div>
  );
}
