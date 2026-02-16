'use client';

import { Banknote, Wallet, PiggyBank } from 'lucide-react';

interface SummaryCardsProps {
  totalGross: number;
  totalNet: number;
  isaSavings: number; // ISA 선택 시 일반 대비 절세액
}

function formatUsd(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function SummaryCards({ totalGross, totalNet, isaSavings }: SummaryCardsProps) {
  const cards = [
    {
      title: '세전 총 배당금',
      value: formatUsd(totalGross),
      icon: Banknote,
      sub: '연간 합산',
    },
    {
      title: '예상 실수령액',
      value: formatUsd(totalNet),
      icon: Wallet,
      sub: '세후 합산',
    },
    {
      title: 'ISA 절세 혜택',
      value: isaSavings > 0 ? `+${formatUsd(isaSavings)}` : '-',
      icon: PiggyBank,
      sub: '일반 계좌 대비',
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map(({ title, value, icon: Icon, sub }) => (
        <div
          key={title}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-start gap-4"
        >
          <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600">
            <Icon size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{sub}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
