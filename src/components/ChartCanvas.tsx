import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  StockSymbol,
  Candle,
  DrawingTool,
  DrawingItem,
  TechnicalIndicators,
  ChartType,
  TimeframeRange
} from '../types';
import { calculateRSI, calculateMA } from '../data/mockData';

interface ChartCanvasProps {
  selectedStock: StockSymbol;
  candles: Candle[];
  drawingTool: DrawingTool;
  drawings: DrawingItem[];
  setDrawings: React.Dispatch<React.SetStateAction<DrawingItem[]>>;
  indicators: TechnicalIndicators;
  chartType: ChartType;
  timeframeRange: TimeframeRange;
  setTimeframeRange: (range: TimeframeRange) => void;
}

export const ChartCanvas: React.FC<ChartCanvasProps> = ({
  selectedStock,
  candles,
  drawingTool,
  drawings,
  setDrawings,
  indicators,
  chartType,
  timeframeRange,
  setTimeframeRange
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse interaction state
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<{ x: number; y: number }[]>([]);

  // Dimensions
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const rightMargin = 64; // Y-axis width
  const bottomMargin = 28; // X-axis height
  const chartHeight = Math.max(100, dimensions.height - bottomMargin);
  const chartWidth = Math.max(100, dimensions.width - rightMargin);

  // Calculate Price Range
  const { minPrice, maxPrice, pricePadding } = useMemo(() => {
    if (!candles || candles.length === 0) return { minPrice: 100, maxPrice: 200, pricePadding: 10 };
    let min = Infinity;
    let max = -Infinity;
    candles.forEach((c) => {
      if (c.low < min) min = c.low;
      if (c.high > max) max = c.high;
    });
    const pad = (max - min) * 0.08 || 5;
    return { minPrice: min - pad, maxPrice: max + pad, pricePadding: pad };
  }, [candles]);

  const priceToY = (price: number) => {
    const range = maxPrice - minPrice;
    if (range === 0) return chartHeight / 2;
    return chartHeight - ((price - minPrice) / range) * chartHeight;
  };

  const yToPrice = (y: number) => {
    const range = maxPrice - minPrice;
    return maxPrice - (y / chartHeight) * range;
  };

  const numCandles = candles.length;
  const candleWidth = chartWidth / Math.max(numCandles, 1);

  // Selected or Hovered candle OHLC
  const activeCandle = hoverIndex !== null && candles[hoverIndex] ? candles[hoverIndex] : candles[candles.length - 1];

  // Technical Calculations
  const rsiValues = useMemo(() => calculateRSI(candles), [candles]);
  const ma20Values = useMemo(() => calculateMA(candles, 20), [candles]);
  const ema50Values = useMemo(() => calculateMA(candles, 50), [candles]);

  // Handle Mouse Events for Crosshair & Drawings
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    // Find closest candle index
    if (x >= 0 && x <= chartWidth) {
      const idx = Math.min(numCandles - 1, Math.max(0, Math.floor(x / candleWidth)));
      setHoverIndex(idx);
    } else {
      setHoverIndex(null);
    }

    // Drawing update
    if (isDrawing && drawingTool !== 'crosshair' && drawingTool !== 'select') {
      setCurrentPoints((prev) => [...prev, { x, y }]);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || drawingTool === 'crosshair' || drawingTool === 'select') return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    setCurrentPoints([{ x, y }]);
  };

  const handleMouseUp = () => {
    if (isDrawing && currentPoints.length > 0) {
      let type: 'trendline' | 'horizontal' | 'brush' = 'brush';
      if (drawingTool === 'trendline') type = 'trendline';
      else if (drawingTool === 'horizontal') type = 'horizontal';

      const newDrawing: DrawingItem = {
        id: Date.now().toString(),
        type,
        points: currentPoints,
        color: '#2962ff'
      };

      setDrawings((prev) => [...prev, newDrawing]);
    }
    setIsDrawing(false);
    setCurrentPoints([]);
  };

  // Y-axis tick values
  const yTicks = useMemo(() => {
    const ticks = [];
    const step = (maxPrice - minPrice) / 5;
    for (let i = 0; i <= 5; i++) {
      ticks.push(minPrice + step * i);
    }
    return ticks.reverse();
  }, [minPrice, maxPrice]);

  return (
    <main className="flex-1 flex flex-col min-w-0 bg-[#0b0e11] relative z-10 select-none overflow-hidden">
      {/* Chart Header / Information Overlay */}
      <div className="h-8 flex items-center px-3 shrink-0 z-20 absolute top-0 left-0 w-full pointer-events-none">
        <div className="flex items-baseline gap-2 pointer-events-auto bg-[#0b0e11]/85 backdrop-blur-sm px-2.5 py-1 rounded border border-[#2a2e39]/50 shadow-md">
          <span className="font-headline font-bold text-sm text-[#e1e2e7]">{selectedStock.symbol}</span>
          <span className="font-mono-numeric text-xs text-[#b2b5be]">1D</span>
          <span className="font-mono-numeric text-xs text-[#b2b5be]">{selectedStock.exchange}</span>

          {activeCandle && (
            <div className="flex gap-2.5 ml-2 font-mono-numeric text-xs">
              <span className="text-[#b2b5be]">
                O<span className="text-[#e1e2e7] ml-0.5">{activeCandle.open.toFixed(2)}</span>
              </span>
              <span className="text-[#b2b5be]">
                H<span className="text-[#e1e2e7] ml-0.5">{activeCandle.high.toFixed(2)}</span>
              </span>
              <span className="text-[#b2b5be]">
                L<span className="text-[#e1e2e7] ml-0.5">{activeCandle.low.toFixed(2)}</span>
              </span>
              <span className="text-[#b2b5be]">
                C<span className="text-[#e1e2e7] ml-0.5">{activeCandle.close.toFixed(2)}</span>
              </span>
              <span className="text-[#b2b5be] hidden sm:inline">
                Vol<span className="text-[#e1e2e7] ml-0.5">{(activeCandle.volume / 1000000).toFixed(1)}M</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Chart Area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setMousePos(null);
          setHoverIndex(null);
          setIsDrawing(false);
        }}
        className="flex-1 chart-grid relative w-full h-full cursor-crosshair overflow-hidden"
      >
        {/* Y-Axis (Price) Scale Column */}
        <div className="absolute right-0 top-0 bottom-7 w-16 bg-[#0b0e11]/90 border-l border-[#2a2e39] flex flex-col justify-between py-2 z-20 font-mono-numeric text-[11px] text-[#b2b5be] items-end pr-1.5 select-none pointer-events-none">
          {yTicks.map((price, idx) => (
            <span key={idx}>{price >= 1000 ? price.toFixed(0) : price.toFixed(2)}</span>
          ))}

          {/* Current Price Banner Pill */}
          <div
            className="absolute right-0 bg-[#2962ff] text-white text-right px-1.5 py-0.5 font-bold rounded-l-sm shadow-md transition-all font-mono-numeric text-[11px]"
            style={{
              top: `${Math.max(4, Math.min(chartHeight - 16, priceToY(selectedStock.lastPrice)))}px`
            }}
          >
            {selectedStock.lastPrice >= 1000
              ? selectedStock.lastPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })
              : selectedStock.lastPrice.toFixed(2)}
          </div>

          {/* Crosshair Price Badge */}
          {mousePos && mousePos.y <= chartHeight && (
            <div
              className="absolute right-0 bg-[#323538] text-[#e1e2e7] text-right px-1.5 py-0.5 font-semibold rounded-l-sm border border-[#434656] z-30 font-mono-numeric text-[10px]"
              style={{ top: `${mousePos.y - 10}px` }}
            >
              {yToPrice(mousePos.y).toFixed(2)}
            </div>
          )}
        </div>

        {/* X-Axis (Time) Scale Bar */}
        <div className="absolute left-0 bottom-0 right-16 h-7 bg-[#0b0e11]/90 border-t border-[#2a2e39] flex justify-between px-3 z-20 font-mono-numeric text-[11px] text-[#b2b5be] items-center pointer-events-none">
          {candles.filter((_, idx) => idx % Math.ceil(candles.length / 8) === 0).map((c, i) => (
            <span key={i}>{c.time}</span>
          ))}
          <span className="text-[#2962ff] font-bold">Today</span>

          {/* Crosshair Time Badge */}
          {mousePos && hoverIndex !== null && candles[hoverIndex] && (
            <div
              className="absolute bg-[#323538] text-[#e1e2e7] px-2 py-0.5 rounded border border-[#434656] z-30 font-mono-numeric text-[10px] transform -translate-x-1/2"
              style={{ left: `${mousePos.x}px`, bottom: '2px' }}
            >
              {candles[hoverIndex].time}
            </div>
          )}
        </div>

        {/* SVG Chart Drawing Layer */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          style={{ width: `${chartWidth}px`, height: `${chartHeight}px` }}
        >
          {/* Moving Averages */}
          {indicators.ma20 && (
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeLinejoin="round"
              points={candles
                .map((_, i) => {
                  const val = ma20Values[i];
                  if (val === null) return null;
                  const x = i * candleWidth + candleWidth / 2;
                  const y = priceToY(val);
                  return `${x},${y}`;
                })
                .filter(Boolean)
                .join(' ')}
            />
          )}

          {indicators.ema50 && (
            <polyline
              fill="none"
              stroke="#06b6d4"
              strokeWidth="1.5"
              strokeLinejoin="round"
              points={candles
                .map((_, i) => {
                  const val = ema50Values[i];
                  if (val === null) return null;
                  const x = i * candleWidth + candleWidth / 2;
                  const y = priceToY(val);
                  return `${x},${y}`;
                })
                .filter(Boolean)
                .join(' ')}
            />
          )}

          {/* Chart Types Rendering */}
          {chartType === 'candlestick' &&
            candles.map((c, i) => {
              const x = i * candleWidth + candleWidth / 2;
              const isBull = c.close >= c.open;
              const color = isBull ? '#26a69a' : '#ef5350';
              const openY = priceToY(c.open);
              const closeY = priceToY(c.close);
              const highY = priceToY(c.high);
              const lowY = priceToY(c.low);

              const bodyTop = Math.min(openY, closeY);
              const bodyHeight = Math.max(Math.abs(closeY - openY), 1.5);
              const bodyWidth = Math.max(candleWidth * 0.65, 3);

              return (
                <g key={i}>
                  {/* High/Low Wick */}
                  <line
                    x1={x}
                    y1={highY}
                    x2={x}
                    y2={lowY}
                    stroke={color}
                    strokeWidth="1.2"
                  />
                  {/* Candle Body */}
                  <rect
                    x={x - bodyWidth / 2}
                    y={bodyTop}
                    width={bodyWidth}
                    height={bodyHeight}
                    fill={color}
                    rx="0.5"
                  />
                </g>
              );
            })}

          {chartType === 'line' && (
            <polyline
              fill="none"
              stroke="#2962ff"
              strokeWidth="2"
              strokeLinejoin="round"
              points={candles
                .map((c, i) => {
                  const x = i * candleWidth + candleWidth / 2;
                  const y = priceToY(c.close);
                  return `${x},${y}`;
                })
                .join(' ')}
            />
          )}

          {chartType === 'area' && (
            <g>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2962ff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2962ff" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <polygon
                fill="url(#areaGradient)"
                points={`
                  ${candleWidth / 2},${chartHeight} 
                  ${candles
                    .map((c, i) => {
                      const x = i * candleWidth + candleWidth / 2;
                      const y = priceToY(c.close);
                      return `${x},${y}`;
                    })
                    .join(' ')} 
                  ${(candles.length - 1) * candleWidth + candleWidth / 2},${chartHeight}
                `}
              />
              <polyline
                fill="none"
                stroke="#2962ff"
                strokeWidth="2"
                points={candles
                  .map((c, i) => {
                    const x = i * candleWidth + candleWidth / 2;
                    const y = priceToY(c.close);
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            </g>
          )}

          {chartType === 'bar' &&
            candles.map((c, i) => {
              const x = i * candleWidth + candleWidth / 2;
              const isBull = c.close >= c.open;
              const color = isBull ? '#26a69a' : '#ef5350';
              const openY = priceToY(c.open);
              const closeY = priceToY(c.close);
              const highY = priceToY(c.high);
              const lowY = priceToY(c.low);
              const tickWidth = Math.max(candleWidth * 0.3, 2);

              return (
                <g key={i}>
                  <line x1={x} y1={highY} x2={x} y2={lowY} stroke={color} strokeWidth="1.5" />
                  <line x1={x - tickWidth} y1={openY} x2={x} y2={openY} stroke={color} strokeWidth="1.5" />
                  <line x1={x} y1={closeY} x2={x + tickWidth} y2={closeY} stroke={color} strokeWidth="1.5" />
                </g>
              );
            })}

          {/* Volume Overlay Bars at Bottom */}
          {indicators.volume &&
            candles.map((c, i) => {
              const x = i * candleWidth + candleWidth / 2;
              const isBull = c.close >= c.open;
              const color = isBull ? 'rgba(38, 166, 154, 0.25)' : 'rgba(239, 83, 80, 0.25)';
              const volHeight = Math.min(60, (c.volume / 6000000) * 40);
              const bodyWidth = Math.max(candleWidth * 0.6, 2);

              return (
                <rect
                  key={`vol-${i}`}
                  x={x - bodyWidth / 2}
                  y={chartHeight - volHeight}
                  width={bodyWidth}
                  height={volHeight}
                  fill={color}
                />
              );
            })}

          {/* User Drawings Layer */}
          {drawings.map((draw) => {
            if (draw.type === 'horizontal' && draw.points[0]) {
              return (
                <line
                  key={draw.id}
                  x1={0}
                  y1={draw.points[0].y}
                  x2={chartWidth}
                  y2={draw.points[0].y}
                  stroke="#2962ff"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              );
            }
            if (draw.type === 'trendline' && draw.points.length >= 2) {
              const p1 = draw.points[0];
              const p2 = draw.points[draw.points.length - 1];
              return (
                <line
                  key={draw.id}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="#2962ff"
                  strokeWidth="2"
                />
              );
            }
            if (draw.type === 'brush' && draw.points.length > 1) {
              return (
                <polyline
                  key={draw.id}
                  fill="none"
                  stroke="#2962ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  points={draw.points.map((p) => `${p.x},${p.y}`).join(' ')}
                />
              );
            }
            return null;
          })}

          {/* Current Live Drawing Preview */}
          {isDrawing && currentPoints.length > 1 && (
            <polyline
              fill="none"
              stroke="#2962ff"
              strokeWidth="2"
              strokeDasharray="2 2"
              points={currentPoints.map((p) => `${p.x},${p.y}`).join(' ')}
            />
          )}

          {/* Interactive Crosshair Lines */}
          {mousePos && mousePos.x <= chartWidth && mousePos.y <= chartHeight && (
            <g className="pointer-events-none">
              <line
                x1={0}
                y1={mousePos.y}
                x2={chartWidth}
                y2={mousePos.y}
                stroke="#8d90a2"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <line
                x1={mousePos.x}
                y1={0}
                x2={mousePos.x}
                y2={chartHeight}
                stroke="#8d90a2"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Secondary Indicator Pane (RSI) */}
      {indicators.rsi && (
        <div className="h-28 border-t border-[#2a2e39] relative w-full flex shrink-0 bg-[#0b0e11]">
          {/* Indicator Title */}
          <div className="absolute top-1 left-3 z-20 flex gap-2 text-xs">
            <span className="font-bold text-[#e1e2e7]">RSI</span>
            <span className="text-[#b2b5be]">14, close, SMA, 14, 2</span>
          </div>

          {/* Indicator Y-Axis */}
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-[#0b0e11]/90 border-l border-[#2a2e39] flex flex-col justify-between py-1.5 z-20 font-mono-numeric text-[10px] text-[#b2b5be] items-end pr-1.5">
            <span>70.00</span>
            <span>50.00</span>
            <span>30.00</span>
          </div>

          {/* Indicator Canvas Area */}
          <div className="flex-1 chart-grid relative mr-16">
            {/* Overbought/Oversold Bands */}
            <div className="absolute top-1/4 w-full h-px border-t border-dashed border-[#434656]/50" />
            <div className="absolute bottom-1/4 w-full h-px border-t border-dashed border-[#434656]/50" />
            <div className="absolute inset-y-1/4 w-full bg-[#b6c4ff]/5" />

            {/* RSI Curve Line */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <polyline
                fill="none"
                stroke="#b6c4ff"
                strokeWidth="1.5"
                strokeLinejoin="round"
                points={rsiValues
                  .map((val, idx) => {
                    const x = (idx / Math.max(rsiValues.length - 1, 1)) * 100;
                    // Scale RSI 0-100 to svg viewBox 0-100 inverted
                    const y = 100 - val;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            </svg>
          </div>
        </div>
      )}

      {/* Bottom Timeframe Range Selector Bar */}
      <div className="h-7 border-t border-[#2a2e39] bg-[#1d2023] flex items-center px-3 shrink-0 z-30 select-none">
        <div className="flex space-x-1 font-mono-numeric text-xs">
          {(['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'All'] as TimeframeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeframeRange(range)}
              className={`px-2 py-0.5 rounded transition-colors ${
                timeframeRange === range
                  ? 'bg-[#323538] text-[#e1e2e7] font-bold border border-[#434656]'
                  : 'text-[#b2b5be] hover:text-[#e1e2e7] hover:bg-[#37393d]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 text-[#b2b5be] text-xs">
          <span className="material-symbols-outlined text-[16px] cursor-pointer hover:text-[#e1e2e7]" title="Calendar Range">
            calendar_today
          </span>
          <span className="material-symbols-outlined text-[16px] cursor-pointer hover:text-[#e1e2e7]" title="Multi-chart Grid">
            auto_awesome_mosaic
          </span>
        </div>
      </div>
    </main>
  );
};
