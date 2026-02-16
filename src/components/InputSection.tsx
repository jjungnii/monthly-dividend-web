'use client';

import { Plus } from 'lucide-react';
import { useCallback } from 'react';
import type { StockEntry } from '@/src/lib/types';
import StockRow from './StockRow';

interface InputSectionProps {
  entries: StockEntry[];
  onEntriesChange: (entries: StockEntry[]) => void;
}

function generateId() {
  return `row-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function InputSection({ entries, onEntriesChange }: InputSectionProps) {
  const addRow = useCallback(() => {
    onEntriesChange([
      ...entries,
      { id: generateId(), ticker: '', quantity: 0, marketAccount: 'US_DIRECT' },
    ]);
  }, [entries, onEntriesChange]);

  const updateRow = useCallback(
    (id: string, field: keyof StockEntry, value: string | number) => {
      onEntriesChange(
        entries.map((e) => (e.id === id ? { ...e, [field]: value } : e))
      );
    },
    [entries, onEntriesChange]
  );

  const removeRow = useCallback(
    (id: string) => {
      onEntriesChange(entries.filter((e) => e.id !== id));
    },
    [entries, onEntriesChange]
  );

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">종목 입력</h2>
        <button
          type="button"
          onClick={addRow}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition font-medium"
        >
          <Plus size={18} />
          종목 추가
        </button>
      </div>
      <div className="space-y-3">
        {entries.length === 0 ? (
          <p className="text-gray-500 py-4 text-center">종목을 추가해 주세요.</p>
        ) : (
          entries.map((entry) => (
            <StockRow
              key={entry.id}
              entry={entry}
              onUpdate={updateRow}
              onRemove={removeRow}
              canRemove={entries.length > 1}
            />
          ))
        )}
      </div>
    </section>
  );
}
