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
  GitPullRequest,
  BookOpen,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeDS: DSType;
  setActiveDS: (ds: DSType) => void;
  beginnerMode: boolean;
  setBeginnerMode: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeDS,
  setActiveDS,
  beginnerMode,
  setBeginnerMode
}) => {
  const dsList: { id: DSType; icon: React.ReactNode }[] = [
    { id: 'arrays', icon: <Columns className="w-5 h-5" /> },
    { id: 'linked-lists', icon: <Share2 className="w-5 h-5" /> },
    { id: 'stack', icon: <Layers className="w-5 h-5" /> },
    { id: 'queue', icon: <Users className="w-5 h-5" /> },
    { id: 'trees', icon: <GitMerge className="w-5 h-5" /> },
    { id: 'graphs', icon: <Network className="w-5 h-5" /> },
    { id: 'hash-tables', icon: <Hash className="w-5 h-5" /> },
    { id: 'tries', icon: <GitPullRequest className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-72 bg-[#131A2E] border-r border-[#1F2947] flex flex-col h-screen select-none z-20 shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#1F2947] flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F8CFF] to-[#00D084] flex items-center justify-center shadow-lg shadow-[#4F8CFF]/20">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-white tracking-wide">VisualDS</h1>
          <p className="text-xs text-[#8B98B8]">Premium DS Learning</p>
        </div>
      </div>

      {/* Beginner Mode Toggle Card */}
      <div className="p-4 mx-4 my-4 rounded-xl bg-[#0B1020] border border-[#1F2947] shadow-inner">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-4 h-4 ${beginnerMode ? 'text-[#00D084]' : 'text-[#8B98B8]'}`} />
            <span className="text-sm font-semibold text-white">Beginner Mode</span>
          </div>
          <button 
            onClick={() => setBeginnerMode(!beginnerMode)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 cursor-pointer ${
              beginnerMode ? 'bg-[#00D084]' : 'bg-[#2A365C]'
            }`}
            title="Toggle Beginner Mode"
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
              beginnerMode ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>
        </div>
        <p className="text-xs text-[#8B98B8] leading-relaxed">
          {beginnerMode 
            ? "Simple English concepts & everyday analogies enabled." 
            : "Standard academic view & formal explanations."}
        </p>
      </div>

      {/* Learning Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1.5 custom-scrollbar">
        <div className="text-[11px] font-semibold text-[#6C7D9F] uppercase tracking-wider px-3 mb-2">
          Data Structures
        </div>
        {dsList.map((item) => {
          const info = dsContentData[item.id];
          const isActive = activeDS === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveDS(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                isActive 
                  ? 'bg-[#4F8CFF] text-white shadow-lg shadow-[#4F8CFF]/25 font-semibold translate-x-1' 
                  : 'text-[#9AA8C7] hover:bg-[#1C2646] hover:text-white'
              }`}
            >
              <div className={isActive ? 'text-white' : 'text-[#6C7D9F] group-hover:text-white transition-colors'}>
                {item.icon}
              </div>
              <span className="truncate">{info.name}</span>
            </button>
          );
        })}
      </div>

      {/* Footer / Info */}
      <div className="p-4 border-t border-[#1F2947] text-center text-xs text-[#6C7D9F]">
        <p className="font-medium text-[#8B98B8]">Smooth & Stable Visualizer</p>
        <p className="mt-1 opacity-70">Rules: No shaking • Step-by-step</p>
      </div>
    </aside>
  );
};
