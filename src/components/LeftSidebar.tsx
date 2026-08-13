import React from 'react';
import { DrawingTool } from '../types';

interface LeftSidebarProps {
  activeTool: DrawingTool;
  setActiveTool: (tool: DrawingTool) => void;
  onClearDrawings: () => void;
  drawingsCount: number;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  activeTool,
  setActiveTool,
  onClearDrawings,
  drawingsCount
}) => {
  return (
    <aside className="bg-[#1d2023] text-[#b6c4ff] left-0 h-full w-12 border-r border-[#2a2e39] flex flex-col items-center py-2 gap-1 z-40 shrink-0 select-none">
      {/* Tools */}
      <button
        onClick={() => setActiveTool('crosshair')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'crosshair'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Crosshair Pointer"
      >
        <span className="material-symbols-outlined text-[18px]">my_location</span>
      </button>

      <div className="w-6 h-px bg-[#2a2e39] my-0.5" />

      <button
        onClick={() => setActiveTool('trendline')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'trendline'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Trend Line Tool (Click & drag on chart)"
      >
        <span className="material-symbols-outlined text-[18px]">show_chart</span>
      </button>

      <button
        onClick={() => setActiveTool('horizontal')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'horizontal'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Horizontal Price Level"
      >
        <span className="material-symbols-outlined text-[18px]">horizontal_rule</span>
      </button>

      <button
        onClick={() => setActiveTool('fibonacci')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'fibonacci'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Fibonacci Retracement"
      >
        <span className="material-symbols-outlined text-[18px]">align_horizontal_left</span>
      </button>

      <button
        onClick={() => setActiveTool('brush')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'brush'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Freehand Brush Drawing"
      >
        <span className="material-symbols-outlined text-[18px]">brush</span>
      </button>

      <button
        onClick={() => setActiveTool('text')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'text'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Text Annotation"
      >
        <span className="material-symbols-outlined text-[18px]">text_fields</span>
      </button>

      <button
        onClick={() => setActiveTool('pattern')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTool === 'pattern'
            ? 'bg-[#2962ff] text-white shadow-md'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Chart Pattern Tool"
      >
        <span className="material-symbols-outlined text-[18px]">share</span>
      </button>

      {/* Bottom Actions */}
      <div className="mt-auto flex flex-col items-center gap-1 w-full">
        {drawingsCount > 0 && (
          <button
            onClick={onClearDrawings}
            className="w-9 h-9 flex justify-center items-center text-[#ef5350] hover:bg-[#ef5350]/15 transition-all rounded"
            title={`Clear ${drawingsCount} Drawing(s)`}
          >
            <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
          </button>
        )}

        <div className="w-6 h-px bg-[#2a2e39] my-0.5" />

        <button
          className="w-9 h-9 flex justify-center items-center text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538] transition-all rounded"
          title="Undo"
        >
          <span className="material-symbols-outlined text-[18px]">undo</span>
        </button>
        <button
          className="w-9 h-9 flex justify-center items-center text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538] transition-all rounded"
          title="Redo"
        >
          <span className="material-symbols-outlined text-[18px]">redo</span>
        </button>
        <button
          className="w-9 h-9 flex justify-center items-center text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538] transition-all rounded mt-1"
          title="Help & Shortcuts"
        >
          <span className="material-symbols-outlined text-[18px]">help</span>
        </button>
      </div>
    </aside>
  );
};
