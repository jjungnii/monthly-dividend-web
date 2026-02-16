'use client';

import { useCallback, useMemo, useState } from 'react';
import InputSection from '@/src/components/InputSection';
import SummaryCards from '@/src/components/SummaryCards';
import ChartSection from '@/src/components/ChartSection';
import type { StockEntry } from '@/src/lib/types';
import {
  calcTotalGross,
  calcTotalNet,
  calcIsaSavings,
  calcMonthlyDividends,
} from '@/src/lib/calculations';

const initialEntries: StockEntry[] = [
  {
    id: 'initial-1',
    ticker: '',
    quantity: 0,
    marketAccount: 'US_DIRECT',
  },
];

export default function Home() {
  const [entries, setEntries] = useState<StockEntry[]>(initialEntries);
  const [chartData, setChartData] = useState<ReturnType<typeof calcMonthlyDividends> | null>(null);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const totalGross = useMemo(() => calcTotalGross(entries), [entries]);
  const totalNet = useMemo(() => calcTotalNet(entries), [entries]);
  const isaSavings = useMemo(() => calcIsaSavings(entries), [entries]);

  const handleFetchChart = useCallback(() => {
    setIsChartLoading(true);
    setChartData(null);
    setTimeout(() => {
      setChartData(calcMonthlyDividends(entries));
      setIsChartLoading(false);
    }, 300);
  }, [entries]);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-6">
      <header className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          월별 배당금 계산기
        </h1>
        <p className="text-gray-500 mt-1">
          종목·수량·시장/계좌를 입력하면 세후 실수령액과 월별 예상 배당금을 확인할 수 있습니다.
        </p>
      </header>

      <InputSection entries={entries} onEntriesChange={setEntries} />

      <SummaryCards
        totalGross={totalGross}
        totalNet={totalNet}
        isaSavings={isaSavings}
      />

      <ChartSection
        monthlyData={chartData}
        onFetch={handleFetchChart}
        isLoading={isChartLoading}
      />
    </main>
  );
}
