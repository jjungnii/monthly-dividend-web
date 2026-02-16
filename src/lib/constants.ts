/**
 * 가짜 배당 주기 데이터 (API 연동 전 목업)
 * SCHD: 3, 6, 9, 12월 | O: 매월 | TIGER 미국배당다우존스: 매월
 */

export type TickerKey = 'SCHD' | 'O' | 'TIGER_US_DOW';

/** 월별 배당금 (1~12월, 해당 월에 지급되는 1주당 배당금 USD) */
export const DIVIDEND_SCHEDULE: Record<TickerKey, Record<number, number>> = {
  SCHD: {
    1: 0,
    2: 0,
    3: 0.75,
    4: 0,
    5: 0,
    6: 0.75,
    7: 0,
    8: 0,
    9: 0.75,
    10: 0,
    11: 0,
    12: 0.75,
  },
  O: {
    1: 0.257,
    2: 0.257,
    3: 0.257,
    4: 0.257,
    5: 0.257,
    6: 0.257,
    7: 0.257,
    8: 0.257,
    9: 0.257,
    10: 0.257,
    11: 0.257,
    12: 0.257,
  },
  TIGER_US_DOW: {
    1: 0.42,
    2: 0.42,
    3: 0.42,
    4: 0.42,
    5: 0.42,
    6: 0.42,
    7: 0.42,
    8: 0.42,
    9: 0.42,
    10: 0.42,
    11: 0.42,
    12: 0.42,
  },
};

/** 티커 표시명 */
export const TICKER_LABELS: Record<TickerKey, string> = {
  SCHD: 'SCHD',
  O: 'O',
  TIGER_US_DOW: 'TIGER 미국배당다우존스',
};

/** 입력 티커 문자열 → 상수 키 매핑 (대소문자 무시) */
export function normalizeTicker(input: string): TickerKey | null {
  const upper = input.trim().toUpperCase();
  if (upper === 'SCHD') return 'SCHD';
  if (upper === 'O') return 'O';
  if (upper.includes('TIGER') && (upper.includes('다우') || upper.includes('DOW'))) return 'TIGER_US_DOW';
  if (upper === 'TIGER 미국배당다우존스' || upper === 'TIGER US DOW') return 'TIGER_US_DOW';
  return null;
}

/** 월별 DPS 가져오기 (미지원 티커는 0) */
export function getMonthlyDps(ticker: TickerKey, month: number): number {
  const schedule = DIVIDEND_SCHEDULE[ticker];
  return schedule?.[month] ?? 0;
}
