import { useState, useEffect, useMemo } from 'react';
import {
  StockSymbol,
  Timeframe,
  TimeframeRange,
  ChartType,
  DrawingTool,
  DrawingItem,
  TechnicalIndicators,
  AlertTrigger
} from './types';
import { INITIAL_STOCKS, generateCandles } from './data/mockData';
import { TopNavBar } from './components/TopNavBar';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar, RightTab } from './components/RightSidebar';
import { WatchlistPanel } from './components/WatchlistPanel';
import { ChartCanvas } from './components/ChartCanvas';
import { SymbolSearchModal } from './components/SymbolSearchModal';
import { IndicatorsModal } from './components/IndicatorsModal';
import { AlertsModal } from './components/AlertsModal';

export default function App() {
  // Main Stocks & Selected Symbol
  const [stocks, setStocks] = useState<StockSymbol[]>(INITIAL_STOCKS);
  const [selectedStock, setSelectedStock] = useState<StockSymbol>(INITIAL_STOCKS[0]);

  // Chart Configuration
  const [timeframe, setTimeframe] = useState<Timeframe>('1D');
  const [timeframeRange, setTimeframeRange] = useState<TimeframeRange>('YTD');
  const [chartType, setChartType] = useState<ChartType>('candlestick');

  // Tools & Drawings
  const [activeTool, setActiveTool] = useState<DrawingTool>('crosshair');
  const [drawings, setDrawings] = useState<DrawingItem[]>([]);

  // Indicators
  const [indicators, setIndicators] = useState<TechnicalIndicators>({
    rsi: true,
    macd: false,
    ma20: true,
    ema50: true,
    bollinger: false,
    volume: true
  });

  // Real-time Ticks Simulation
  const [isLive, setIsLive] = useState<boolean>(true);

  // Right Side Panel Tabs
  const [rightTab, setRightTab] = useState<RightTab>('watchlist');
  const [rightPanelOpen, setRightPanelOpen] = useState<boolean>(true);

  // Modals
  const [isSymbolSearchOpen, setIsSymbolSearchOpen] = useState(false);
  const [isIndicatorsModalOpen, setIsIndicatorsModalOpen] = useState(false);
  const [isAlertsModalOpen, setIsAlertsModalOpen] = useState(false);

  // Price Alerts
  const [alerts, setAlerts] = useState<AlertTrigger[]>([]);

  // Generated Candlestick Data for Selected Stock and Timeframe
  const [candles, setCandles] = useState(() =>
    generateCandles(selectedStock.symbol, timeframe)
  );

  // Regenerate candles when selected stock or timeframe changes
  useEffect(() => {
    setCandles(generateCandles(selectedStock.symbol, timeframe));
  }, [selectedStock.symbol, timeframe]);

  // Live Market Tick Updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Fluctuate last price slightly
      const deltaPercent = (Math.random() - 0.49) * 0.003;
      setStocks((prevStocks) =>
        prevStocks.map((s) => {
          if (s.symbol === selectedStock.symbol) {
            const newPrice = Number((s.lastPrice * (1 + deltaPercent)).toFixed(2));
            const newChange = Number((newPrice - s.open).toFixed(2));
            const newChangePct = Number(((newChange / s.open) * 100).toFixed(2));

            // Update selectedStock reference as well
            setSelectedStock((curr) =>
              curr.symbol === s.symbol
                ? {
                    ...curr,
                    lastPrice: newPrice,
                    change: newChange,
                    changePercent: newChangePct,
                    high: Math.max(curr.high, newPrice),
                    low: Math.min(curr.low, newPrice)
                  }
                : curr
            );

            return {
              ...s,
              lastPrice: newPrice,
              change: newChange,
              changePercent: newChangePct,
              high: Math.max(s.high, newPrice),
              low: Math.min(s.low, newPrice)
            };
          }
          return s;
        })
      );

      // Update current candle close
      setCandles((prevCandles) => {
        if (prevCandles.length === 0) return prevCandles;
        const lastIdx = prevCandles.length - 1;
        const lastCandle = prevCandles[lastIdx];
        const updatedClose = Number((lastCandle.close * (1 + deltaPercent)).toFixed(2));

        const updated = [...prevCandles];
        updated[lastIdx] = {
          ...lastCandle,
          close: updatedClose,
          high: Math.max(lastCandle.high, updatedClose),
          low: Math.min(lastCandle.low, updatedClose)
        };
        return updated;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isLive, selectedStock.symbol]);

  // Add stock to watchlist handler
  const handleAddStockToWatchlist = (newStock: StockSymbol) => {
    if (!stocks.some((s) => s.symbol === newStock.symbol)) {
      setStocks((prev) => [...prev, newStock]);
    }
  };

  const watchlistSymbols = useMemo(() => stocks.map((s) => s.symbol), [stocks]);

  return (
    <div className="bg-[#111417] text-[#e1e2e7] h-screen overflow-hidden flex flex-col font-sans select-none antialiased">
      {/* Top Navigation Bar */}
      <TopNavBar
        selectedStock={selectedStock}
        timeframe={timeframe}
        setTimeframe={setTimeframe}
        chartType={chartType}
        setChartType={setChartType}
        onOpenSymbolSearch={() => setIsSymbolSearchOpen(true)}
        onOpenIndicators={() => setIsIndicatorsModalOpen(true)}
        onOpenAlerts={() => setIsAlertsModalOpen(true)}
        isLive={isLive}
        setIsLive={setIsLive}
      />

      {/* Main Workspace Workspace Layout */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Drawing Tools Sidebar */}
        <LeftSidebar
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          onClearDrawings={() => setDrawings([])}
          drawingsCount={drawings.length}
        />

        {/* Center Interactive Candlestick Chart Area */}
        <ChartCanvas
          selectedStock={selectedStock}
          candles={candles}
          drawingTool={activeTool}
          drawings={drawings}
          setDrawings={setDrawings}
          indicators={indicators}
          chartType={chartType}
          timeframeRange={timeframeRange}
          setTimeframeRange={setTimeframeRange}
        />

        {/* Right Watchlist & Details Drawer Panel */}
        {rightPanelOpen && (
          <WatchlistPanel
            activeTab={rightTab}
            stocks={stocks}
            selectedStock={selectedStock}
            onSelectStock={setSelectedStock}
            onOpenAddSymbol={() => setIsSymbolSearchOpen(true)}
            alerts={alerts}
            onOpenAddAlert={() => setIsAlertsModalOpen(true)}
          />
        )}

        {/* Right Dock Tabs */}
        <RightSidebar
          activeTab={rightTab}
          setActiveTab={setRightTab}
          isOpen={rightPanelOpen}
          setIsOpen={setRightPanelOpen}
        />
      </div>

      {/* Modals */}
      <SymbolSearchModal
        isOpen={isSymbolSearchOpen}
        onClose={() => setIsSymbolSearchOpen(false)}
        onSelectStock={setSelectedStock}
        onAddStockToWatchlist={handleAddStockToWatchlist}
        watchlistSymbols={watchlistSymbols}
      />

      <IndicatorsModal
        isOpen={isIndicatorsModalOpen}
        onClose={() => setIsIndicatorsModalOpen(false)}
        indicators={indicators}
        setIndicators={setIndicators}
      />

      <AlertsModal
        isOpen={isAlertsModalOpen}
        onClose={() => setIsAlertsModalOpen(false)}
        selectedStock={selectedStock}
        onAddAlert={(alert) => setAlerts((prev) => [...prev, alert])}
      />
    </div>
  );
}
