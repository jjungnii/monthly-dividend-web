'use client';

import { Info } from 'lucide-react';
import type { MarketAccountType, StockEntry } from '@/src/lib/types';

const MARKET_OPTIONS: { value: MarketAccountType; label: string; tooltip?: string }[] = [
  { value: 'US_DIRECT', label: '미국 직투 (15%)', tooltip: 'ISA 선택 불가' },
  { value: 'OVERSEAS_ETF_GENERAL', label: '국내 해외 ETF · 일반 계좌 (15.4%)' },
  { value: 'OVERSEAS_ETF_ISA', label: '국내 해외 ETF · ISA 계좌 (9.9%)' },
];

interface StockRowProps {
  entry: StockEntry;
  onUpdate: (id: string, field: keyof StockEntry, value: string | number) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

export default function StockRow({ entry, onUpdate, onRemove, canRemove }: StockRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 p-3 bg-gray-50 rounded-xl">
      <input
        type="text"
        placeholder="티커 (예: SCHD, O)"
        value={entry.ticker}
        onChange={(e) => onUpdate(entry.id, 'ticker', e.target.value)}
        className="flex-1 min-w-[100px] px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition"
      />
      <input
        type="number"
        placeholder="수량"
        min={0}
        value={entry.quantity || ''}
        onChange={(e) => onUpdate(entry.id, 'quantity', e.target.value ? Number(e.target.value) : 0)}
        className="w-24 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition"
      />
      <div className="flex items-center gap-1.5 flex-1 min-w-[200px]">
        <select
          value={entry.marketAccount}
          onChange={(e) => onUpdate(entry.id, 'marketAccount', e.target.value as MarketAccountType)}
          className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition bg-white"
        >
          {MARKET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {entry.marketAccount === 'US_DIRECT' && (
          <span
            className="text-gray-400 hover:text-gray-600 cursor-help"
            title={MARKET_OPTIONS.find((o) => o.value === 'US_DIRECT')?.tooltip}
          >
            <Info size={18} />
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={() => onRemove(entry.id)}
        disabled={!canRemove}
        className="px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
        aria-label="행 삭제"
      >
        삭제
      </button>
    </div>
  );
}
