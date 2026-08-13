export type Timeframe = '1m' | '5m' | '15m' | '1H' | '1D' | '1W' | '1M';
export type TimeframeRange = '1D' | '5D' | '1M' | '3M' | '6M' | 'YTD' | '1Y' | '5Y' | 'All';
export type ChartType = 'candlestick' | 'line' | 'area' | 'bar';

export type DrawingTool = 
  | 'select'
  | 'crosshair'
  | 'trendline'
  | 'horizontal'
  | 'fibonacci'
  | 'brush'
  | 'text'
  | 'pattern';

export interface Candle {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface StockSymbol {
  symbol: string;
  name: string;
  category: 'Stock' | 'Crypto' | 'Index' | 'Forex';
  exchange: string;
  lastPrice: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  open: number;
  volume: string;
  dayRangeMin: number;
  dayRangeMax: number;
  yearRangeMin: number;
  yearRangeMax: number;
  marketCap: string;
  peRatio: string;
  divYield: string;
  logoUrl?: string;
}

export interface DrawingItem {
  id: string;
  type: 'trendline' | 'horizontal' | 'brush';
  points: { x: number; y: number; price?: number; index?: number }[];
  color: string;
}

export interface TechnicalIndicators {
  rsi: boolean;
  macd: boolean;
  ma20: boolean;
  ema50: boolean;
  bollinger: boolean;
  volume: boolean;
}

export interface AlertTrigger {
  id: string;
  symbol: string;
  price: number;
  condition: 'above' | 'below';
  createdAt: string;
  active: boolean;
}
