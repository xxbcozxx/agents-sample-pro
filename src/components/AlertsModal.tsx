import React, { useState } from 'react';
import { StockSymbol, AlertTrigger } from '../types';

interface AlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStock: StockSymbol;
  onAddAlert: (alert: AlertTrigger) => void;
}

export const AlertsModal: React.FC<AlertsModalProps> = ({
  isOpen,
  onClose,
  selectedStock,
  onAddAlert
}) => {
  const [targetPrice, setTargetPrice] = useState<string>(selectedStock.lastPrice.toString());
  const [condition, setCondition] = useState<'above' | 'below'>('above');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(targetPrice);
    if (isNaN(priceNum)) return;

    const newAlert: AlertTrigger = {
      id: Date.now().toString(),
      symbol: selectedStock.symbol,
      price: priceNum,
      condition,
      createdAt: new Date().toLocaleTimeString(),
      active: true
    };

    onAddAlert(newAlert);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none">
      <div className="bg-[#1d2023] border border-[#2a2e39] rounded-lg shadow-2xl w-full max-w-md flex flex-col overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="p-3 border-b border-[#2a2e39] flex justify-between items-center bg-[#111417]">
          <h3 className="font-headline font-bold text-sm text-[#e1e2e7] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962ff] text-[20px]">add_alert</span>
            Create Alert for {selectedStock.symbol}
          </h3>
          <button
            onClick={onClose}
            className="text-[#8d90a2] hover:text-[#e1e2e7] w-7 h-7 flex items-center justify-center rounded hover:bg-[#323538]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-xs text-[#8d90a2] mb-1 font-mono-numeric">Symbol</label>
            <div className="p-2 bg-[#111417] rounded border border-[#2a2e39] text-xs font-bold font-mono-numeric text-[#2962ff]">
              {selectedStock.symbol} ({selectedStock.name})
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#8d90a2] mb-1 font-mono-numeric">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as 'above' | 'below')}
              className="w-full p-2 bg-[#111417] text-[#e1e2e7] border border-[#2a2e39] rounded text-xs outline-none focus:border-[#2962ff]"
            >
              <option value="above">Price Rises Above Target</option>
              <option value="below">Price Drops Below Target</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#8d90a2] mb-1 font-mono-numeric">
              Target Price ($) — Current: ${selectedStock.lastPrice.toFixed(2)}
            </label>
            <input
              type="number"
              step="any"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              className="w-full p-2 bg-[#111417] text-[#e1e2e7] border border-[#2a2e39] rounded text-xs outline-none font-mono-numeric focus:border-[#2962ff]"
              required
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[#2a2e39]">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded text-xs text-[#8d90a2] hover:bg-[#323538]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded text-xs bg-[#2962ff] text-white hover:bg-[#2962ff]/90 font-medium"
            >
              Set Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
