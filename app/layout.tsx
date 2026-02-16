import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '월별 배당금 계산기',
  description: '종목별 수량·시장/계좌에 따른 월별 예상 배당금을 계산합니다.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
