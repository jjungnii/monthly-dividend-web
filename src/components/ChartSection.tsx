'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { MonthlyDividend } from '@/src/lib/types';

interface ChartSectionProps {
  monthlyData: MonthlyDividend[] | null;
  onFetch: () => void;
  isLoading?: boolean;
}

export default function ChartSection({ monthlyData, onFetch, isLoading }: ChartSectionProps) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">월별 예상 배당금</h2>
        <button
          type="button"
          onClick={onFetch}
          disabled={isLoading}
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 transition font-medium"
        >
          {isLoading ? '조회 중...' : '조회하기'}
        </button>
      </div>
      {monthlyData && monthlyData.length > 0 ? (
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `$${v}`} />
              <Tooltip
                formatter={(value: number) => [`$${value.toFixed(2)}`, '']}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                labelFormatter={(label) => `${label}월`}
              />
              <Legend />
              <Bar dataKey="gross" name="세전" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              <Bar dataKey="net" name="실수령" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-[280px] flex items-center justify-center rounded-xl bg-gray-50 text-gray-500">
          위에서 종목을 입력한 뒤 &apos;조회하기&apos;를 눌러 주세요.
        </div>
      )}
    </section>
  );
}
