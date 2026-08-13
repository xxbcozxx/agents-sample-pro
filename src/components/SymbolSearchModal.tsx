import React, { useState } from 'react';
import { StockSymbol } from '../types';
import { INITIAL_STOCKS } from '../data/mockData';

interface SymbolSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectStock: (stock: StockSymbol) => void;
  onAddStockToWatchlist: (stock: StockSymbol) => void;
  watchlistSymbols: string[];
}

export const SymbolSearchModal: React.FC<SymbolSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectStock,
  onAddStockToWatchlist,
  watchlistSymbols
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Stock' | 'Crypto' | 'Index' | 'Forex'>('All');

  if (!isOpen) return null;

  const filtered = INITIAL_STOCKS.filter((stock) => {
    const matchesQuery =
      stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
      stock.name.toLowerCase().includes(query.toLowerCase());
    const matchesCat = activeCategory === 'All' || stock.category === activeCategory;
    return matchesQuery && matchesCat;
  });

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none">
      <div className="bg-[#1d2023] border border-[#2a2e39] rounded-lg shadow-2xl w-full max-w-xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Search Header */}
        <div className="p-3 border-b border-[#2a2e39] flex items-center gap-2">
          <span className="material-symbols-outlined text-[#8d90a2] text-[20px]">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search symbol (e.g. AAPL, BTCUSD, SPX, NVDA)..."
            className="flex-1 bg-transparent text-[#e1e2e7] placeholder-[#8d90a2] text-sm outline-none font-mono-numeric"
          />
          <button
            onClick={onClose}
            className="text-[#8d90a2] hover:text-[#e1e2e7] w-7 h-7 flex items-center justify-center rounded hover:bg-[#323538]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-[#2a2e39] px-3 bg-[#111417] text-xs font-mono-numeric">
          {(['All', 'Stock', 'Crypto', 'Index', 'Forex'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-2 border-b-2 font-medium transition-colors ${
                activeCategory === cat
                  ? 'border-[#2962ff] text-[#2962ff]'
                  : 'border-transparent text-[#8d90a2] hover:text-[#e1e2e7]'
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto divide-y divide-[#2a2e39]/50">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#8d90a2]">
              No symbols found matching "{query}".
            </div>
          ) : (
            filtered.map((stock) => {
              const inWatchlist = watchlistSymbols.includes(stock.symbol);
              return (
                <div
                  key={stock.symbol}
                  className="px-4 py-2.5 hover:bg-[#323538] flex items-center justify-between cursor-pointer group transition-colors"
                >
                  <div
                    onClick={() => {
                      onSelectStock(stock);
                      onClose();
                    }}
                    className="flex items-center gap-3 flex-1 min-w-0"
                  >
                    {stock.logoUrl ? (
                      <img
                        src={stock.logoUrl}
                        alt={stock.symbol}
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#2a2e39] text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {stock.symbol[0]}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-numeric font-bold text-sm text-[#e1e2e7] group-hover:text-[#2962ff]">
                          {stock.symbol}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#2a2e39] text-[#8d90a2]">
                          {stock.exchange}
                        </span>
                      </div>
                      <div className="text-xs text-[#8d90a2] truncate">{stock.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right font-mono-numeric text-xs">
                      <div className="text-[#e1e2e7] font-semibold">${stock.lastPrice.toFixed(2)}</div>
                      <div className={stock.change >= 0 ? 'text-[#26a69a]' : 'text-[#ef5350]'}>
                        {stock.change >= 0 ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddStockToWatchlist(stock);
                      }}
                      className={`w-7 h-7 flex items-center justify-center rounded border transition-colors ${
                        inWatchlist
                          ? 'border-[#26a69a] text-[#26a69a] bg-[#26a69a]/10'
                          : 'border-[#2a2e39] text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
                      }`}
                      title={inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {inWatchlist ? 'check' : 'add'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
