import { getMonthlyDps, normalizeTicker } from './constants';
import type { TickerKey } from './constants';
import { TAX_RATES, type StockEntry, type MonthlyDividend } from './types';

const MONTH_LABELS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

function getAnnualDps(tickerKey: TickerKey | null): number {
  if (!tickerKey) return 0;
  let sum = 0;
  for (let m = 1; m <= 12; m++) sum += getMonthlyDps(tickerKey, m);
  return sum;
}

/** 세전 총 배당금 (연간) */
export function calcTotalGross(entries: StockEntry[]): number {
  return entries.reduce((sum, e) => {
    const key = normalizeTicker(e.ticker);
    const annualDps = getAnnualDps(key);
    return sum + e.quantity * annualDps;
  }, 0);
}

/** 예상 실수령액 (연간): Dividend_net = Quantity × DPS × (1 - TaxRate) */
export function calcTotalNet(entries: StockEntry[]): number {
  return entries.reduce((sum, e) => {
    const key = normalizeTicker(e.ticker);
    const annualDps = getAnnualDps(key);
    const rate = TAX_RATES[e.marketAccount];
    return sum + e.quantity * annualDps * (1 - rate);
  }, 0);
}

/** ISA 절세 혜택: ISA 선택한 종목만, 일반(15.4%) 대비 아낀 세금 */
export function calcIsaSavings(entries: StockEntry[]): number {
  return entries.reduce((sum, e) => {
    if (e.marketAccount !== 'OVERSEAS_ETF_ISA') return sum;
    const key = normalizeTicker(e.ticker);
    const annualDps = getAnnualDps(key);
    const taxGeneral = 0.154;
    const taxIsa = 0.099;
    return sum + e.quantity * annualDps * (taxGeneral - taxIsa);
  }, 0);
}

/** 월별 세전/세후 배당금 */
export function calcMonthlyDividends(entries: StockEntry[]): MonthlyDividend[] {
  return Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    let gross = 0;
    let net = 0;
    for (const e of entries) {
      const key = normalizeTicker(e.ticker);
      const dps = key ? getMonthlyDps(key, month) : 0;
      const rate = TAX_RATES[e.marketAccount];
      gross += e.quantity * dps;
      net += e.quantity * dps * (1 - rate);
    }
    return { month, label: MONTH_LABELS[i], gross, net };
  });
}
