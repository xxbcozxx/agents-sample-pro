import { StockSymbol, Candle, Timeframe } from '../types';

export const INITIAL_STOCKS: StockSymbol[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    category: 'Stock',
    exchange: 'NASDAQ',
    lastPrice: 174.79,
    change: -2.12,
    changePercent: -1.20,
    open: 173.24,
    high: 175.40,
    low: 171.96,
    volume: '45.2M',
    dayRangeMin: 171.96,
    dayRangeMax: 175.40,
    yearRangeMin: 155.98,
    yearRangeMax: 199.62,
    marketCap: '2.71T',
    peRatio: '28.4',
    divYield: '0.55%',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoYi_QY48xDcANb7a8l_j9DIYOSI4TgA9ucdTclfNbSbv1o1Vy5z1V15MXLPOSBtrlylHssw2CGKiO68T9r9McGLxMfxZqvvvMGgeUtwm2tQtcwmM6okrmPIxuxWXxN-sz6Y8QD4RGfYz9Bkx4u1ZiMOFt-wxKPA2LmgYw0DdIWmzK1ksfa3gNRl1Fjl3y1U9CuHy0FSIDwZvgRJuzwaR4Nm1oiBglyxuOMQdJF31qojI_mQXUNDkCYg'
  },
  {
    symbol: 'SPX',
    name: 'S&P 500 Index',
    category: 'Index',
    exchange: 'INDEX',
    lastPrice: 5123.41,
    change: 22.95,
    changePercent: 0.45,
    open: 5100.20,
    high: 5135.10,
    low: 5092.40,
    volume: '2.8B',
    dayRangeMin: 5092.40,
    dayRangeMax: 5135.10,
    yearRangeMin: 4103.78,
    yearRangeMax: 5264.85,
    marketCap: '42.1T',
    peRatio: '24.2',
    divYield: '1.35%',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeCT_seVZoPYNFE_staouooEz3YfMkQckSNS-wH8V9Yfe_0o29n0y0YafChDbqNtDZlqS56OYpaLdWOPAUWu5f10jNds9Oz1z-5IQrd0jIMCq6laFubflF1r__S9l200gVCQG-gMKYXyEiGZY1xfRmYG0T5t6wv5xDN1NzvzchN4Gh8EeO4gdRyjZumI7ZD_A1mxkXJbG8kPsHnj6tt_36Aov6PUll2AOZPRq05iOgt8em87WSK5MH2Q'
  },
  {
    symbol: 'NDX',
    name: 'Nasdaq 100 Index',
    category: 'Index',
    exchange: 'NASDAQ',
    lastPrice: 17983.12,
    change: 146.20,
    changePercent: 0.82,
    open: 17840.00,
    high: 18050.50,
    low: 17810.20,
    volume: '3.4B',
    dayRangeMin: 17810.20,
    dayRangeMax: 18050.50,
    yearRangeMin: 14020.10,
    yearRangeMax: 18460.00,
    marketCap: '18.9T',
    peRatio: '31.1',
    divYield: '0.82%',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5q9WPOAosWpfWPCWqYHJAuO8ObdzPkAPwObI05LwooldsHGIrM84Ar7A5pwGlqmACJlIZNWy6Lk7cCQ0PvbheKiPpfH6_QI1bbPzTj_0HI7Sa5SRg20wxAL_6eoUXFA43qMDoNGFLVrai-3a-dwf0KnTju6MQUOfmW1XBRnrAuChEnO-XUmyu-ICrNuqGwgDI2lZqhU6JCyyoARBmnxKVWIU7mtI9h_g7XxSH-zS6YKvoMRf10eYhQg'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    category: 'Stock',
    exchange: 'NASDAQ',
    lastPrice: 198.54,
    change: -4.75,
    changePercent: -2.34,
    open: 202.10,
    high: 204.30,
    low: 196.80,
    volume: '88.4M',
    dayRangeMin: 196.80,
    dayRangeMax: 204.30,
    yearRangeMin: 138.80,
    yearRangeMax: 271.00,
    marketCap: '632.1B',
    peRatio: '42.8',
    divYield: 'N/A',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD899wIIEG0gUudrbJeR_bZOoB94UbNN_rUgzwT12mtbQIBxQQriiuhJmN8h9VlwtiX2Nlrfn50XVYD4zRXZGk22vJR-9CkFErbOlwEnsmMUtGky4904qSfrocs88SUjPiJc1xYFAqSM2rWe2w1FBHiC9CDdI_ou7b7_ADex9QEIzrVZ43GB8OrwLJPKGOVYXYPIzDbxsbZq55yjQAlYoQTNNDS3gzU8C2lvOmqDwklQ3bi3RRUY9cSNA'
  },
  {
    symbol: 'BTCUSD',
    name: 'Bitcoin / US Dollar',
    category: 'Crypto',
    exchange: 'BINANCE',
    lastPrice: 63420.10,
    change: 2510.40,
    changePercent: 4.12,
    open: 60910.00,
    high: 64150.00,
    low: 60400.00,
    volume: '34.2B',
    dayRangeMin: 60400.00,
    dayRangeMax: 64150.00,
    yearRangeMin: 25800.00,
    yearRangeMax: 73750.00,
    marketCap: '1.24T',
    peRatio: 'N/A',
    divYield: 'N/A',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8SF7tTTX2Zk40zrEF5xUn1qgyG_q2SH1nMzB6MUSRlGXRxdyOQjspyaVYb6JjUrFovAOynsT6LiBSpn05N11O8uSQp_PJUGeyurth6WhDco5kv1ruBCG-QxXe1eGVBA6fsauPlWrr3cspXXE2-wfjpQtUxdRsCS74Nf7iu0yhcw00R__ZUxzpqRapwwAqjKN8wjA2VhiL4_tmWqM9XCBdvYAIqIzfswYAtJAK_lKMeaG-47NTnQFZug'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    category: 'Stock',
    exchange: 'NASDAQ',
    lastPrice: 875.28,
    change: 21.40,
    changePercent: 2.51,
    open: 855.00,
    high: 882.00,
    low: 850.10,
    volume: '52.1M',
    dayRangeMin: 850.10,
    dayRangeMax: 882.00,
    yearRangeMin: 392.30,
    yearRangeMax: 974.00,
    marketCap: '2.18T',
    peRatio: '68.2',
    divYield: '0.08%',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    category: 'Stock',
    exchange: 'NASDAQ',
    lastPrice: 415.30,
    change: 3.12,
    changePercent: 0.76,
    open: 412.50,
    high: 417.80,
    low: 411.20,
    volume: '21.4M',
    dayRangeMin: 411.20,
    dayRangeMax: 417.80,
    yearRangeMin: 309.20,
    yearRangeMax: 430.80,
    marketCap: '3.09T',
    peRatio: '36.1',
    divYield: '0.72%',
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    category: 'Stock',
    exchange: 'NASDAQ',
    lastPrice: 178.15,
    change: -1.05,
    changePercent: -0.59,
    open: 179.20,
    high: 180.50,
    low: 176.90,
    volume: '38.6M',
    dayRangeMin: 176.90,
    dayRangeMax: 180.50,
    yearRangeMin: 118.30,
    yearRangeMax: 189.80,
    marketCap: '1.85T',
    peRatio: '43.5',
    divYield: 'N/A',
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    category: 'Stock',
    exchange: 'NASDAQ',
    lastPrice: 154.20,
    change: 1.85,
    changePercent: 1.21,
    open: 152.50,
    high: 155.60,
    low: 152.00,
    volume: '26.8M',
    dayRangeMin: 152.00,
    dayRangeMax: 155.60,
    yearRangeMin: 115.80,
    yearRangeMax: 160.20,
    marketCap: '1.92T',
    peRatio: '25.3',
    divYield: '0.52%',
  },
  {
    symbol: 'ETHUSD',
    name: 'Ethereum / US Dollar',
    category: 'Crypto',
    exchange: 'BINANCE',
    lastPrice: 3480.50,
    change: 112.30,
    changePercent: 3.33,
    open: 3368.20,
    high: 3520.00,
    low: 3340.10,
    volume: '16.5B',
    dayRangeMin: 3340.10,
    dayRangeMax: 3520.00,
    yearRangeMin: 1520.00,
    yearRangeMax: 4090.00,
    marketCap: '418B',
    peRatio: 'N/A',
    divYield: 'N/A',
  }
];

export function generateCandles(symbol: string, timeframe: Timeframe, count = 70): Candle[] {
  const stock = INITIAL_STOCKS.find(s => s.symbol === symbol) || INITIAL_STOCKS[0];
  const basePrice = stock.lastPrice;
  const candles: Candle[] = [];

  const now = Date.now();
  let intervalMs = 86400000; // 1D
  if (timeframe === '1m') intervalMs = 60000;
  else if (timeframe === '5m') intervalMs = 300000;
  else if (timeframe === '15m') intervalMs = 900000;
  else if (timeframe === '1H') intervalMs = 3600000;
  else if (timeframe === '1W') intervalMs = 604800000;
  else if (timeframe === '1M') intervalMs = 2592000000;

  // Generate smooth Brownian motion with trend to mimic realistic financial charts
  let currentPrice = basePrice * 0.88;
  const volatility = basePrice * 0.015;

  for (let i = count - 1; i >= 0; i--) {
    const timestamp = now - i * intervalMs;
    const dateObj = new Date(timestamp);
    
    let timeStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (timeframe === '1m' || timeframe === '5m' || timeframe === '15m' || timeframe === '1H') {
      timeStr = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    }

    // Pseudo-random trend wave
    const wave = Math.sin(i / 8) * (basePrice * 0.02) + Math.cos(i / 4) * (basePrice * 0.01);
    const open = currentPrice;
    const change = (Math.random() - 0.48) * volatility + wave * 0.1;
    const close = Math.max(open + change, 1);
    const high = Math.max(open, close) + Math.random() * (volatility * 0.6);
    const low = Math.max(Math.min(open, close) - Math.random() * (volatility * 0.6), 0.5);
    const volume = Math.floor(Math.random() * 5000000 + 1000000);

    // Keep last candle close equal to stock.lastPrice
    const finalClose = i === 0 ? basePrice : close;
    const finalHigh = i === 0 ? Math.max(high, basePrice) : high;
    const finalLow = i === 0 ? Math.min(low, basePrice) : low;

    candles.push({
      time: timeStr,
      timestamp,
      open: Number(open.toFixed(2)),
      high: Number(finalHigh.toFixed(2)),
      low: Number(finalLow.toFixed(2)),
      close: Number(finalClose.toFixed(2)),
      volume
    });

    currentPrice = close;
  }

  return candles;
}

export function calculateRSI(candles: Candle[], period = 14): number[] {
  const rsiValues: number[] = [];
  let gains = 0;
  let losses = 0;

  for (let i = 0; i < candles.length; i++) {
    if (i === 0) {
      rsiValues.push(50);
      continue;
    }

    const change = candles[i].close - candles[i - 1].close;
    if (i <= period) {
      if (change >= 0) gains += change;
      else losses -= change;

      if (i === period) {
        const avgGain = gains / period;
        const avgLoss = losses / period;
        const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        rsiValues.push(100 - 100 / (1 + rs));
      } else {
        rsiValues.push(50 + Math.sin(i) * 15);
      }
    } else {
      const gain = change >= 0 ? change : 0;
      const loss = change < 0 ? -change : 0;
      gains = (gains * (period - 1) + gain) / period;
      losses = (losses * (period - 1) + loss) / period;
      const rs = losses === 0 ? 100 : gains / losses;
      rsiValues.push(Number((100 - 100 / (1 + rs)).toFixed(2)));
    }
  }

  return rsiValues;
}

export function calculateMA(candles: Candle[], period = 20): (number | null)[] {
  return candles.map((_, idx) => {
    if (idx < period - 1) return null;
    const slice = candles.slice(idx - period + 1, idx + 1);
    const sum = slice.reduce((acc, c) => acc + c.close, 0);
    return Number((sum / period).toFixed(2));
  });
}
