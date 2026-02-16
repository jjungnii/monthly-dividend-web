/** 시장/계좌 유형 */
export type MarketAccountType =
  | 'US_DIRECT'           // 미국 직투 15%
  | 'OVERSEAS_ETF_GENERAL' // 국내 상장 해외 ETF 일반 15.4%
  | 'OVERSEAS_ETF_ISA';    // 국내 상장 해외 ETF ISA 9.9%

export const TAX_RATES: Record<MarketAccountType, number> = {
  US_DIRECT: 0.15,
  OVERSEAS_ETF_GENERAL: 0.154,
  OVERSEAS_ETF_ISA: 0.099,
};

export interface StockEntry {
  id: string;
  ticker: string;
  quantity: number;
  marketAccount: MarketAccountType;
}

export interface MonthlyDividend {
  month: number;
  label: string;
  gross: number;
  net: number;
}
