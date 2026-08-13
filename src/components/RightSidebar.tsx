import React from 'react';

export type RightTab = 'watchlist' | 'alerts' | 'data' | 'hotlists' | 'calendar';

interface RightSidebarProps {
  activeTab: RightTab;
  setActiveTab: (tab: RightTab) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen
}) => {
  const handleTabClick = (tab: RightTab) => {
    if (activeTab === tab) {
      setIsOpen(!isOpen);
    } else {
      setActiveTab(tab);
      setIsOpen(true);
    }
  };

  return (
    <aside className="bg-[#1d2023] text-[#b6c4ff] right-0 h-full w-12 border-l border-[#2a2e39] flex flex-col items-center py-2 gap-1 z-40 shrink-0 select-none">
      <button
        onClick={() => handleTabClick('watchlist')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTab === 'watchlist' && isOpen
            ? 'bg-[#323538] text-[#2962ff] border-r-2 border-[#2962ff]'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Watchlist & Stock Details"
      >
        <span className="material-symbols-outlined text-[18px]">list</span>
      </button>

      <button
        onClick={() => handleTabClick('alerts')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTab === 'alerts' && isOpen
            ? 'bg-[#323538] text-[#2962ff] border-r-2 border-[#2962ff]'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Alerts Manager"
      >
        <span className="material-symbols-outlined text-[18px]">notifications</span>
      </button>

      <button
        onClick={() => handleTabClick('data')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTab === 'data' && isOpen
            ? 'bg-[#323538] text-[#2962ff] border-r-2 border-[#2962ff]'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Data Window"
      >
        <span className="material-symbols-outlined text-[18px]">grid_view</span>
      </button>

      <button
        onClick={() => handleTabClick('hotlists')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTab === 'hotlists' && isOpen
            ? 'bg-[#323538] text-[#2962ff] border-r-2 border-[#2962ff]'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Market Hotlists (Gainers/Losers)"
      >
        <span className="material-symbols-outlined text-[18px]">trending_up</span>
      </button>

      <button
        onClick={() => handleTabClick('calendar')}
        className={`w-9 h-9 flex justify-center items-center transition-all rounded ${
          activeTab === 'calendar' && isOpen
            ? 'bg-[#323538] text-[#2962ff] border-r-2 border-[#2962ff]'
            : 'text-[#8d90a2] hover:text-[#e1e2e7] hover:bg-[#323538]'
        }`}
        title="Economic Calendar"
      >
        <span className="material-symbols-outlined text-[18px]">calendar_today</span>
      </button>
    </aside>
  );
};
