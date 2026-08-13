import React from 'react';
import { TechnicalIndicators } from '../types';

interface IndicatorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  indicators: TechnicalIndicators;
  setIndicators: React.Dispatch<React.SetStateAction<TechnicalIndicators>>;
}

export const IndicatorsModal: React.FC<IndicatorsModalProps> = ({
  isOpen,
  onClose,
  indicators,
  setIndicators
}) => {
  if (!isOpen) return null;

  const toggleIndicator = (key: keyof TechnicalIndicators) => {
    setIndicators((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const list = [
    {
      key: 'rsi' as const,
      name: 'Relative Strength Index (RSI)',
      desc: 'Momentum oscillator measuring speed and change of price movements (14 period)',
      category: 'Oscillator'
    },
    {
      key: 'ma20' as const,
      name: 'Simple Moving Average (MA 20)',
      desc: '20-period arithmetic moving average overlay line (Yellow)',
      category: 'Trend'
    },
    {
      key: 'ema50' as const,
      name: 'Exponential Moving Average (EMA 50)',
      desc: '50-period exponential weighted average overlay line (Cyan)',
      category: 'Trend'
    },
    {
      key: 'volume' as const,
      name: 'Volume Histogram',
      desc: 'Trading volume bars displayed at bottom of main price pane',
      category: 'Volume'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none">
      <div className="bg-[#1d2023] border border-[#2a2e39] rounded-lg shadow-2xl w-full max-w-lg flex flex-col overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="p-3 border-b border-[#2a2e39] flex justify-between items-center bg-[#111417]">
          <h3 className="font-headline font-bold text-sm text-[#e1e2e7] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962ff] text-[20px]">monitoring</span>
            Technical Indicators & Overlays
          </h3>
          <button
            onClick={onClose}
            className="text-[#8d90a2] hover:text-[#e1e2e7] w-7 h-7 flex items-center justify-center rounded hover:bg-[#323538]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="p-3 space-y-2 max-h-[380px] overflow-y-auto">
          {list.map((item) => {
            const active = indicators[item.key];
            return (
              <div
                key={item.key}
                onClick={() => toggleIndicator(item.key)}
                className={`p-3 rounded border cursor-pointer transition-all flex items-start justify-between ${
                  active
                    ? 'bg-[#2962ff]/10 border-[#2962ff]'
                    : 'bg-[#111417] border-[#2a2e39] hover:bg-[#323538]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-[#e1e2e7]">{item.name}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#2a2e39] text-[#8d90a2]">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8d90a2] mt-1">{item.desc}</p>
                </div>
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center border mt-0.5 transition-colors ${
                    active ? 'bg-[#2962ff] border-[#2962ff] text-white' : 'border-[#434656]'
                  }`}
                >
                  {active && <span className="material-symbols-outlined text-[14px]">check</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-[#2a2e39] bg-[#111417] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#2962ff] hover:bg-[#2962ff]/90 text-white text-xs px-4 py-1.5 rounded font-medium"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
