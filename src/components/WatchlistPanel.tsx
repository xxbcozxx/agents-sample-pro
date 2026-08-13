import React, { useState } from 'react';
import { StockSymbol, AlertTrigger } from '../types';
import { RightTab } from './RightSidebar';

interface WatchlistPanelProps {
  activeTab: RightTab;
  stocks: StockSymbol[];
  selectedStock: StockSymbol;
  onSelectStock: (stock: StockSymbol) => void;
  onOpenAddSymbol: () => void;
  alerts: AlertTrigger[];
  onOpenAddAlert: () => void;
}

export const WatchlistPanel: React.FC<WatchlistPanelProps> = ({
  activeTab,
  stocks,
  selectedStock,
  onSelectStock,
  onOpenAddSymbol,
  alerts,
  onOpenAddAlert
}) => {
  const [sortField, setSortField] = useState<'symbol' | 'last' | 'change'>('symbol');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field: 'symbol' | 'last' | 'change') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const sortedStocks = [...stocks].sort((a, b) => {
    let comp = 0;
    if (sortField === 'symbol') comp = a.symbol.localeCompare(b.symbol);
    else if (sortField === 'last') comp = a.lastPrice - b.lastPrice;
    else if (sortField === 'change') comp = a.changePercent - b.changePercent;
    return sortAsc ? comp : -comp;
  });

  // Calculate day range percentage position
  const dayRangeSpread = selectedStock.dayRangeMax - selectedStock.dayRangeMin;
  const dayRangePos = dayRangeSpread > 0 
    ? Math.min(100, Math.max(0, ((selectedStock.lastPrice - selectedStock.dayRangeMin) / dayRangeSpread) * 100))
    : 50;

  // Calculate 52wk range percentage position
  const yearRangeSpread = selectedStock.yearRangeMax - selectedStock.yearRangeMin;
  const yearRangePos = yearRangeSpread > 0
    ? Math.min(100, Math.max(0, ((selectedStock.lastPrice - selectedStock.yearRangeMin) / yearRangeSpread) * 100))
    : 50;

  return (
    <div className="w-[300px] h-full bg-[#111417] border-l border-[#2a2e39] flex flex-col z-30 shrink-0 select-none overflow-hidden">
      {activeTab === 'watchlist' && (
        <>
          {/* Header */}
          <div className="h-11 border-b border-[#2a2e39] flex items-center justify-between px-3 shrink-0 bg-[#1d2023]/60">
            <h2 className="font-headline font-bold text-sm text-[#e1e2e7] tracking-tight">
              Watchlist
            </h2>
            <div className="flex gap-1.5 text-[#8d90a2]">
              <button
                onClick={onOpenAddSymbol}
                className="w-6 h-6 flex items-center justify-center rounded hover:text-[#e1e2e7] hover:bg-[#323538] transition-colors"
                title="Add Symbol to Watchlist"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
              </button>
              <button
                className="w-6 h-6 flex items-center justify-center rounded hover:text-[#e1e2e7] hover:bg-[#323538] transition-colors"
                title="More Options"
              >
                <span className="material-symbols-outlined text-[18px]">more_horiz</span>
              </button>
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-[1.8fr_1fr_1fr] gap-1 px-3 py-1.5 border-b border-[#2a2e39] font-mono-numeric text-[10px] text-[#b2b5be] bg-[#111417] sticky top-0 z-10 font-bold uppercase tracking-wider">
            <div
              onClick={() => handleSort('symbol')}
              className="cursor-pointer hover:text-[#e1e2e7] flex items-center gap-0.5"
            >
              SYMBOL {sortField === 'symbol' && (sortAsc ? '▲' : '▼')}
            </div>
            <div
              onClick={() => handleSort('last')}
              className="text-right cursor-pointer hover:text-[#e1e2e7]"
            >
              LAST {sortField === 'last' && (sortAsc ? '▲' : '▼')}
            </div>
            <div
              onClick={() => handleSort('change')}
              className="text-right cursor-pointer hover:text-[#e1e2e7]"
            >
              CHG% {sortField === 'change' && (sortAsc ? '▲' : '▼')}
            </div>
          </div>

          {/* List Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col py-0.5">
              {sortedStocks.map((stock) => {
                const isActive = stock.symbol === selectedStock.symbol;
                const isPositive = stock.change >= 0;

                return (
                  <div
                    key={stock.symbol}
                    onClick={() => onSelectStock(stock)}
                    className={`grid grid-cols-[1.8fr_1fr_1fr] gap-1 px-3 py-2 cursor-pointer group items-center transition-colors border-l-2 ${
                      isActive
                        ? 'bg-[#323538] border-[#2962ff]'
                        : 'hover:bg-[#1d2023] border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {stock.logoUrl ? (
                        <img
                          src={stock.logoUrl}
                          alt={stock.symbol}
                          className="w-4 h-4 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-4 h-4 rounded-full bg-[#2a2e39] text-[#e1e2e7] flex items-center justify-center text-[9px] font-bold shrink-0">
                          {stock.symbol[0]}
                        </div>
                      )}
                      <span
                        className={`font-mono-numeric text-xs font-bold truncate ${
                          isActive
                            ? 'text-[#2962ff]'
                            : 'text-[#e1e2e7] group-hover:text-[#2962ff]'
                        }`}
                      >
                        {stock.symbol}
                      </span>
                    </div>

                    <div className="text-right font-mono-numeric text-xs text-[#e1e2e7]">
                      {stock.lastPrice >= 1000
                        ? stock.lastPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })
                        : stock.lastPrice.toFixed(2)}
                    </div>

                    <div
                      className={`text-right font-mono-numeric text-xs font-medium ${
                        isPositive ? 'text-[#26a69a]' : 'text-[#ef5350]'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Panel (Bottom Right) */}
          <div className="h-60 border-t border-[#2a2e39] bg-[#1d2023] flex flex-col shrink-0">
            {/* Symbol Header */}
            <div className="p-3 border-b border-[#2a2e39] flex items-center gap-2.5">
              {selectedStock.logoUrl ? (
                <img
                  src={selectedStock.logoUrl}
                  alt={selectedStock.symbol}
                  className="w-7 h-7 rounded-full object-cover shrink-0"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-[#2962ff] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {selectedStock.symbol[0]}
                </div>
              )}
              <div className="min-w-0">
                <div className="font-headline font-bold text-sm text-[#e1e2e7] truncate leading-tight">
                  {selectedStock.name}
                </div>
                <div className="text-[11px] text-[#b2b5be]">
                  {selectedStock.exchange}: {selectedStock.symbol}
                </div>
              </div>
            </div>

            {/* Price & Change */}
            <div className="p-3 flex-1 flex flex-col gap-2.5 overflow-y-auto">
              <div className="flex justify-between items-end">
                <div className="font-headline font-bold text-xl text-[#e1e2e7] font-mono-numeric">
                  {selectedStock.lastPrice >= 1000
                    ? selectedStock.lastPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })
                    : selectedStock.lastPrice.toFixed(2)}
                </div>
                <div
                  className={`text-xs flex items-center font-mono-numeric font-medium ${
                    selectedStock.change >= 0 ? 'text-[#26a69a]' : 'text-[#ef5350]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {selectedStock.change >= 0 ? 'arrow_upward' : 'arrow_downward'}
                  </span>
                  {Math.abs(selectedStock.change).toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                </div>
              </div>

              {/* Day's Range and 52W Range */}
              <div className="grid grid-cols-2 gap-3 mt-1">
                <div className="flex flex-col">
                  <span className="font-mono-numeric text-[9px] text-[#b2b5be] font-bold tracking-wider uppercase">
                    DAY'S RANGE
                  </span>
                  <span className="font-mono-numeric text-[11px] text-[#e1e2e7] mt-0.5">
                    {selectedStock.dayRangeMin.toFixed(2)} - {selectedStock.dayRangeMax.toFixed(2)}
                  </span>
                  <div className="w-full h-1 bg-[#37393d] rounded mt-1 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 bg-[#2962ff] rounded-full"
                      style={{ left: `${dayRangePos}%`, width: '4px', transform: 'translateX(-50%)' }}
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="font-mono-numeric text-[9px] text-[#b2b5be] font-bold tracking-wider uppercase">
                    52WK RANGE
                  </span>
                  <span className="font-mono-numeric text-[11px] text-[#e1e2e7] mt-0.5">
                    {selectedStock.yearRangeMin.toFixed(2)} - {selectedStock.yearRangeMax.toFixed(2)}
                  </span>
                  <div className="w-full h-1 bg-[#37393d] rounded mt-1 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 bg-[#2962ff] rounded-full"
                      style={{ left: `${yearRangePos}%`, width: '4px', transform: 'translateX(-50%)' }}
                    />
                  </div>
                </div>
              </div>

              {/* Key Stats Grid */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono-numeric border-t border-[#2a2e39]/60">
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Mkt Cap</span>
                  <span className="text-[#e1e2e7]">{selectedStock.marketCap}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">P/E Ratio</span>
                  <span className="text-[#e1e2e7]">{selectedStock.peRatio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Div Yield</span>
                  <span className="text-[#e1e2e7]">{selectedStock.divYield}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Volume</span>
                  <span className="text-[#e1e2e7]">{selectedStock.volume}</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'alerts' && (
        <div className="flex-1 flex flex-col p-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#2a2e39]">
            <h3 className="font-headline font-bold text-sm text-[#e1e2e7]">Price Alerts</h3>
            <button
              onClick={onOpenAddAlert}
              className="text-xs bg-[#2962ff] hover:bg-[#2962ff]/90 text-white px-2 py-1 rounded"
            >
              + New Alert
            </button>
          </div>
          <div className="flex-1 overflow-y-auto mt-2 space-y-2">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-xs text-[#8d90a2]">
                No alerts set. Click "+ New Alert" to create one.
              </div>
            ) : (
              alerts.map((al) => (
                <div
                  key={al.id}
                  className="p-2 bg-[#1d2023] rounded border border-[#2a2e39] flex justify-between items-center text-xs"
                >
                  <div>
                    <span className="font-bold font-mono-numeric text-[#2962ff]">{al.symbol}</span>{' '}
                    <span className="text-[#e1e2e7]">
                      {al.condition} ${al.price}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-[#26a69a]" title="Active" />
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'data' && (
        <div className="p-3 text-xs text-[#e1e2e7]">
          <h3 className="font-headline font-bold text-sm mb-2 border-b border-[#2a2e39] pb-1">Data Window</h3>
          <div className="space-y-1.5 font-mono-numeric text-[11px]">
            <div className="flex justify-between"><span>Symbol:</span> <span className="text-[#2962ff]">{selectedStock.symbol}</span></div>
            <div className="flex justify-between"><span>Open:</span> <span>{selectedStock.open}</span></div>
            <div className="flex justify-between"><span>High:</span> <span>{selectedStock.high}</span></div>
            <div className="flex justify-between"><span>Low:</span> <span>{selectedStock.low}</span></div>
            <div className="flex justify-between"><span>Close:</span> <span>{selectedStock.lastPrice}</span></div>
            <div className="flex justify-between"><span>Volume:</span> <span>{selectedStock.volume}</span></div>
          </div>
        </div>
      )}

      {activeTab === 'hotlists' && (
        <div className="p-3 text-xs">
          <h3 className="font-headline font-bold text-sm text-[#e1e2e7] mb-2 border-b border-[#2a2e39] pb-1">Market Hotlists</h3>
          <div className="text-xs text-[#26a69a] font-bold mb-1">Top Gainers</div>
          <div className="space-y-1 font-mono-numeric mb-3">
            <div className="flex justify-between text-[#e1e2e7]"><span>BTCUSD</span> <span className="text-[#26a69a]">+4.12%</span></div>
            <div className="flex justify-between text-[#e1e2e7]"><span>ETHUSD</span> <span className="text-[#26a69a]">+3.33%</span></div>
            <div className="flex justify-between text-[#e1e2e7]"><span>NVDA</span> <span className="text-[#26a69a]">+2.51%</span></div>
          </div>
          <div className="text-xs text-[#ef5350] font-bold mb-1">Top Losers</div>
          <div className="space-y-1 font-mono-numeric">
            <div className="flex justify-between text-[#e1e2e7]"><span>TSLA</span> <span className="text-[#ef5350]">-2.34%</span></div>
            <div className="flex justify-between text-[#e1e2e7]"><span>AAPL</span> <span className="text-[#ef5350]">-1.20%</span></div>
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="p-3 text-xs">
          <h3 className="font-headline font-bold text-sm text-[#e1e2e7] mb-2 border-b border-[#2a2e39] pb-1">Economic Events</h3>
          <div className="space-y-2 text-[11px]">
            <div className="p-1.5 bg-[#1d2023] rounded border border-[#2a2e39]">
              <div className="text-[#2962ff] font-bold">14:00 UTC - FOMC Rate Decision</div>
              <div className="text-[#8d90a2]">Forecast: 5.25% | Prior: 5.25%</div>
            </div>
            <div className="p-1.5 bg-[#1d2023] rounded border border-[#2a2e39]">
              <div className="text-[#26a69a] font-bold">16:30 UTC - US CPI Inflation (YoY)</div>
              <div className="text-[#8d90a2]">Forecast: 3.1% | Prior: 3.2%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
