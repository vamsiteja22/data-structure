import React from 'react';
import { DSType } from '../types';
import { dsContentData } from '../data/dsContent';
import { 
  Columns, 
  Share2, 
  Layers, 
  Users, 
  GitMerge, 
  Network, 
  Hash, 
  BookOpen, 
  Sparkles,
  Sliders,
  Search,
  Cpu,
  LayoutDashboard,
  Sun,
  Moon,
  Check
} from 'lucide-react';

interface SidebarProps {
  activeDS: DSType;
  setActiveDS: (ds: DSType) => void;
  beginnerMode: boolean;
  setBeginnerMode: (val: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  visualizedDS: string[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeDS,
  setActiveDS,
  beginnerMode,
  setBeginnerMode,
  isDarkMode,
  setIsDarkMode,
  visualizedDS
}) => {
  const dsList: { id: DSType; name: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', name: 'Dashboard', icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
    { id: 'arrays', name: 'Arrays', icon: <Columns className="w-4.5 h-4.5" /> },
    { id: 'linked-lists', name: 'Linked Lists', icon: <Share2 className="w-4.5 h-4.5" /> },
    { id: 'stack', name: 'Stack', icon: <Layers className="w-4.5 h-4.5" /> },
    { id: 'queue', name: 'Queue', icon: <Users className="w-4.5 h-4.5" /> },
    { id: 'trees', name: 'Trees & Heaps', icon: <GitMerge className="w-4.5 h-4.5" /> },
    { id: 'graphs', name: 'Graphs', icon: <Network className="w-4.5 h-4.5" /> },
    { id: 'hash-tables', name: 'Hash Tables', icon: <Hash className="w-4.5 h-4.5" /> },
    { id: 'advanced', name: 'Advanced', icon: <Cpu className="w-4.5 h-4.5" /> },
    { id: 'sorting', name: 'Sorting', icon: <Sliders className="w-4.5 h-4.5" /> },
    { id: 'searching', name: 'Searching', icon: <Search className="w-4.5 h-4.5" /> },
  ];

  return (
    <aside className={`w-72 border-r flex flex-col h-screen select-none z-20 shrink-0 ${
      isDarkMode 
        ? 'bg-[#131A2E] border-[#1F2947] text-white' 
        : 'bg-white border-slate-200 text-slate-800'
    }`}>
      {/* Brand Header */}
      <div className={`p-5 border-b flex items-center justify-between ${
        isDarkMode ? 'border-[#1F2947]' : 'border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#4F8CFF] to-[#00D084] flex items-center justify-center shadow-md">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-base tracking-wide">VisualDS</h1>
            <p className="text-[10px] opacity-70">Premium DS Learning</p>
          </div>
        </div>

        {/* Theme Switcher Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`p-2 rounded-lg cursor-pointer transition-all border ${
            isDarkMode 
              ? 'bg-[#0B1020] border-[#2A365C] hover:bg-[#1C2646] text-amber-400' 
              : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-indigo-600'
          }`}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Beginner Mode Toggle Card */}
      <div className={`p-4 mx-4 my-4 rounded-xl border ${
        isDarkMode 
          ? 'bg-[#0B1020] border-[#1F2947]' 
          : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-3.5 h-3.5 ${beginnerMode ? 'text-[#00D084]' : 'text-slate-400'}`} />
            <span className="text-xs font-bold">Beginner Mode</span>
          </div>
          <button 
            onClick={() => setBeginnerMode(!beginnerMode)}
            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
              beginnerMode ? 'bg-[#00D084]' : 'bg-slate-300 dark:bg-[#2A365C]'
            }`}
            title="Toggle Beginner Mode"
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-200 ${
              beginnerMode ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        </div>
        <p className="text-[10px] opacity-75 leading-relaxed">
          {beginnerMode 
            ? "Simple terms & real-world analogies enabled." 
            : "Formal explanations & complexities display."}
        </p>
      </div>

      {/* Learning Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 custom-scrollbar">
        <div className="text-[10px] font-bold text-slate-400 dark:text-[#6C7D9F] uppercase tracking-wider px-3 mb-1.5">
          Core Curriculum
        </div>
        {dsList.map((item) => {
          const info = dsContentData[item.id];
          const isActive = activeDS === item.id;
          const isVisited = visualizedDS.includes(item.id);

          return (
            <button
              key={item.id}
              onClick={() => setActiveDS(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isActive 
                  ? 'bg-[#4F8CFF] text-white shadow-md shadow-[#4F8CFF]/20 font-bold' 
                  : 'hover:bg-slate-100 dark:hover:bg-[#1C2646] opacity-85 hover:opacity-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={isActive ? 'text-white' : 'text-slate-400 dark:text-[#6C7D9F]'}>
                  {item.icon}
                </div>
                <span className="truncate">{item.name}</span>
              </div>
              
              {/* Learning Progress indicator */}
              {isVisited && item.id !== 'dashboard' && (
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  isActive ? 'bg-white/20' : 'bg-[#00D084]/20'
                }`}>
                  <Check className={`w-2.5 h-2.5 ${isActive ? 'text-white' : 'text-[#00D084]'}`} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className={`p-4 border-t text-center text-[10px] opacity-75 ${
        isDarkMode ? 'border-[#1F2947] text-[#6C7D9F]' : 'border-slate-200 text-slate-500'
      }`}>
        <p className="font-semibold">Interactive Visualizer</p>
        <p className="mt-0.5">Smooth, detailed, step-by-step</p>
      </div>
    </aside>
  );
};
