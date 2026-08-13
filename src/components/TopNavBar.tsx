import React from 'react';
import { StockSymbol, Timeframe, ChartType } from '../types';

interface TopNavBarProps {
  selectedStock: StockSymbol;
  timeframe: Timeframe;
  setTimeframe: (tf: Timeframe) => void;
  chartType: ChartType;
  setChartType: (ct: ChartType) => void;
  onOpenSymbolSearch: () => void;
  onOpenIndicators: () => void;
  onOpenAlerts: () => void;
  isLive: boolean;
  setIsLive: React.Dispatch<React.SetStateAction<boolean>>;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  selectedStock,
  timeframe,
  setTimeframe,
  chartType,
  setChartType,
  onOpenSymbolSearch,
  onOpenIndicators,
  onOpenAlerts,
  isLive,
  setIsLive
}) => {
  const timeframes: Timeframe[] = ['1m', '5m', '15m', '1H', '1D', '1W'];

  return (
    <header className="bg-[#272a2e] text-[#b6c4ff] flex justify-between items-center h-[40px] px-2 w-full z-50 border-b border-[#2a2e39] shrink-0 select-none">
      {/* Left Section: Logo & Symbol Search */}
      <div className="flex items-center h-full gap-2 sm:gap-4">
        <div className="flex items-center gap-1.5 cursor-pointer hover:bg-[#37393d] p-1 rounded transition-colors">
          <span className="material-symbols-outlined text-[#2962ff] text-xl font-fill">cloud</span>
          <span className="font-headline font-bold text-[#e1e2e7] text-base hidden sm:block tracking-tight">
            TradingView
          </span>
        </div>

        <div className="h-5 w-px bg-[#2a2e39] mx-0.5 hidden md:block" />

        {/* Symbol Search Button */}
        <button
          onClick={onOpenSymbolSearch}
          className="flex items-center gap-2 bg-[#1d2023] hover:bg-[#37393d] transition-colors px-2.5 py-1 rounded border border-[#2a2e39] h-7 text-left"
          title="Search symbol (Ctrl+K)"
        >
          <div className="flex items-center gap-1.5">
            {selectedStock.logoUrl ? (
              <img
                src={selectedStock.logoUrl}
                alt={selectedStock.symbol}
                className="w-4 h-4 rounded-full object-cover"
              />
            ) : (
              <div className="w-4 h-4 rounded-full bg-[#2962ff] text-white flex items-center justify-center text-[10px] font-bold">
                {selectedStock.symbol[0]}
              </div>
            )}
            <span className="font-mono-numeric font-bold text-xs text-[#e1e2e7]">
              {selectedStock.symbol}
            </span>
          </div>
          <span className="text-[#b2b5be] text-[10px] hidden lg:inline max-w-[100px] truncate">
            {selectedStock.name}
          </span>
          <span className="material-symbols-outlined text-[16px] text-[#8d90a2]">
            expand_more
          </span>
        </button>

        <div className="h-5 w-px bg-[#2a2e39] mx-0.5 hidden md:block" />

        {/* Timeframes */}
        <div className="hidden md:flex items-center h-full gap-1">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2 h-7 rounded font-mono-numeric text-xs transition-colors ${
                timeframe === tf
                  ? 'text-[#b6c4ff] bg-[#2962ff]/20 font-semibold border border-[#2962ff]/40'
                  : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#37393d]'
              }`}
            >
              {tf}
            </button>
          ))}
          <span className="material-symbols-outlined text-[16px] text-[#8d90a2] cursor-pointer hover:text-[#e1e2e7] ml-0.5">
            expand_more
          </span>
        </div>
      </div>

      {/* Center Section: Main Navigation */}
      <nav className="hidden xl:flex items-center h-full gap-1 text-xs">
        <a href="#" className="px-3 h-full flex items-center text-[#c3c5d8] hover:text-[#e1e2e7] hover:bg-[#37393d] transition-colors">
          Products
        </a>
        <a href="#" className="px-3 h-full flex items-center text-[#c3c5d8] hover:text-[#e1e2e7] hover:bg-[#37393d] transition-colors">
          Community
        </a>
        <a href="#" className="px-3 h-full flex items-center text-[#b6c4ff] border-b-2 border-[#2962ff] font-medium">
          Markets
        </a>
        <a href="#" className="px-3 h-full flex items-center text-[#c3c5d8] hover:text-[#e1e2e7] hover:bg-[#37393d] transition-colors">
          News
        </a>
        <a href="#" className="px-3 h-full flex items-center text-[#c3c5d8] hover:text-[#e1e2e7] hover:bg-[#37393d] transition-colors">
          Brokers
        </a>
      </nav>

      {/* Right Section: Chart Tools & Profile */}
      <div className="flex items-center h-full gap-1 sm:gap-2">
        {/* Live Tick Simulation Toggle */}
        <button
          onClick={() => setIsLive(!isLive)}
          className={`flex items-center gap-1.5 px-2 h-7 rounded text-xs font-mono-numeric transition-colors border ${
            isLive
              ? 'bg-[#26a69a]/15 text-[#26a69a] border-[#26a69a]/40'
              : 'bg-[#1d2023] text-[#8d90a2] border-[#2a2e39] hover:text-[#e1e2e7]'
          }`}
          title="Toggle live price ticks simulation"
        >
          <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-[#26a69a] animate-pulse' : 'bg-gray-500'}`} />
          <span className="hidden sm:inline">{isLive ? 'LIVE' : 'PAUSED'}</span>
        </button>

        <div className="h-5 w-px bg-[#2a2e39] mx-0.5 hidden sm:block" />

        {/* Chart Tools */}
        <div className="flex items-center gap-0.5">
          {/* Chart Type selector */}
          <div className="relative group">
            <button
              className="w-7 h-7 flex justify-center items-center rounded hover:bg-[#37393d] text-[#8d90a2] hover:text-[#e1e2e7] transition-colors"
              title={`Chart Type (${chartType})`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {chartType === 'candlestick' ? 'candlestick_chart' : chartType === 'line' ? 'show_chart' : chartType === 'area' ? 'area_chart' : 'bar_chart'}
              </span>
            </button>
            <div className="absolute right-0 top-full mt-1 bg-[#1d2023] border border-[#2a2e39] rounded shadow-xl py-1 hidden group-hover:block z-50 min-w-[120px]">
              <button
                onClick={() => setChartType('candlestick')}
                className={`w-full px-3 py-1 text-left text-xs flex items-center gap-2 hover:bg-[#37393d] ${chartType === 'candlestick' ? 'text-[#2962ff] font-bold' : 'text-[#e1e2e7]'}`}
              >
                <span className="material-symbols-outlined text-[16px]">candlestick_chart</span>
                Candles
              </button>
              <button
                onClick={() => setChartType('line')}
                className={`w-full px-3 py-1 text-left text-xs flex items-center gap-2 hover:bg-[#37393d] ${chartType === 'line' ? 'text-[#2962ff] font-bold' : 'text-[#e1e2e7]'}`}
              >
                <span className="material-symbols-outlined text-[16px]">show_chart</span>
                Line
              </button>
              <button
                onClick={() => setChartType('area')}
                className={`w-full px-3 py-1 text-left text-xs flex items-center gap-2 hover:bg-[#37393d] ${chartType === 'area' ? 'text-[#2962ff] font-bold' : 'text-[#e1e2e7]'}`}
              >
                <span className="material-symbols-outlined text-[16px]">area_chart</span>
                Area
              </button>
              <button
                onClick={() => setChartType('bar')}
                className={`w-full px-3 py-1 text-left text-xs flex items-center gap-2 hover:bg-[#37393d] ${chartType === 'bar' ? 'text-[#2962ff] font-bold' : 'text-[#e1e2e7]'}`}
              >
                <span className="material-symbols-outlined text-[16px]">bar_chart</span>
                Bars
              </button>
            </div>
          </div>

          <button
            onClick={onOpenIndicators}
            className="w-7 h-7 flex justify-center items-center rounded hover:bg-[#37393d] text-[#8d90a2] hover:text-[#e1e2e7] transition-colors"
            title="Technical Indicators (RSI, MACD, MA)"
          >
            <span className="material-symbols-outlined text-[18px]">monitoring</span>
          </button>

          <button
            onClick={onOpenAlerts}
            className="w-7 h-7 flex justify-center items-center rounded hover:bg-[#37393d] text-[#8d90a2] hover:text-[#e1e2e7] transition-colors"
            title="Create Price Alert"
          >
            <span className="material-symbols-outlined text-[18px]">add_alert</span>
          </button>
        </div>

        <div className="h-5 w-px bg-[#2a2e39] mx-0.5 hidden sm:block" />

        {/* Profile & Actions */}
        <div className="flex items-center gap-0.5">
          <button
            onClick={onOpenSymbolSearch}
            className="w-7 h-7 flex justify-center items-center rounded hover:bg-[#37393d] text-[#8d90a2] hover:text-[#e1e2e7] transition-colors"
            title="Search"
          >
            <span className="material-symbols-outlined text-[18px]">search</span>
          </button>
          <button className="w-7 h-7 flex justify-center items-center rounded hover:bg-[#37393d] text-[#8d90a2] hover:text-[#e1e2e7] transition-colors">
            <span className="material-symbols-outlined text-[18px]">settings</span>
          </button>
          <button className="w-7 h-7 flex justify-center items-center rounded hover:bg-[#37393d] text-[#8d90a2] hover:text-[#e1e2e7] transition-colors">
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
        </div>

        <button className="hidden sm:flex bg-[#2962ff] hover:bg-[#2962ff]/90 text-white px-3 h-7 rounded items-center justify-center text-xs font-medium transition-colors ml-1">
          Get started
        </button>
      </div>
    </header>
  );
};
