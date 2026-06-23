import React, { useEffect } from 'react';
import { DSType, OperationState } from '../types';
import { dsContentData } from '../data/dsContent';
import { PlaybackControls } from './PlaybackControls';
import { LearnByDoing } from './LearnByDoing';

// Visualizers
import { ArrayVisualizer } from './visualizers/ArrayVisualizer';
import { StackVisualizer } from './visualizers/StackVisualizer';
import { QueueVisualizer } from './visualizers/QueueVisualizer';
import { LinkedListVisualizer } from './visualizers/LinkedListVisualizer';
import { TreeVisualizer } from './visualizers/TreeVisualizer';
import { GraphVisualizer } from './visualizers/GraphVisualizer';
import { HashTableVisualizer } from './visualizers/HashTableVisualizer';
import { AdvancedVisualizer } from './visualizers/AdvancedVisualizer';
import { SortVisualizer } from './visualizers/SortVisualizer';
import { SearchVisualizer } from './visualizers/SearchVisualizer';
import { DashboardView } from './DashboardView';

interface MainCanvasProps {
  activeDS: DSType;
  setActiveDS: (ds: DSType) => void;
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number | ((prev: number) => number)) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  isDarkMode: boolean;
  visualizedDS: string[];
}

export const MainCanvas: React.FC<MainCanvasProps> = ({
  activeDS,
  setActiveDS,
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed,
  isDarkMode,
  visualizedDS
}) => {
  const dsInfo = dsContentData[activeDS];

  // Auto playback effect
  useEffect(() => {
    let timer: any;
    if (isPlaying && currentOp) {
      if (currentStepIndex < currentOp.steps.length - 1) {
        timer = setTimeout(() => {
          setCurrentStepIndex(prev => prev + 1);
        }, speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIndex, currentOp, speed, setIsPlaying, setCurrentStepIndex]);

  // Reset operation state when switching DS tab
  useEffect(() => {
    setCurrentOp(null);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [activeDS, setCurrentOp, setCurrentStepIndex, setIsPlaying]);

  const hasPrevious = currentOp !== null && currentStepIndex > 0;
  const hasNext = currentOp !== null && currentStepIndex < currentOp.steps.length - 1;

  const handlePrevious = () => {
    if (hasPrevious) {
      setIsPlaying(false);
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      setIsPlaying(false);
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  const isDashboard = activeDS === 'dashboard';

  const renderVisualizer = () => {
    const props = {
      currentOp,
      setCurrentOp,
      currentStepIndex,
      setCurrentStepIndex: (idx: number) => setCurrentStepIndex(idx),
      setIsPlaying
    };

    switch (activeDS) {
      case 'dashboard': 
        return (
          <DashboardView 
            visualizedDS={visualizedDS} 
            isDarkMode={isDarkMode} 
            setActiveDS={setActiveDS} 
          />
        );
      case 'arrays': return <ArrayVisualizer {...props} />;
      case 'stack': return <StackVisualizer {...props} />;
      case 'queue': return <QueueVisualizer {...props} />;
      case 'linked-lists': return <LinkedListVisualizer {...props} />;
      case 'trees': return <TreeVisualizer {...props} />;
      case 'graphs': return <GraphVisualizer {...props} />;
      case 'hash-tables': return <HashTableVisualizer {...props} />;
      case 'advanced': return <AdvancedVisualizer {...props} />;
      case 'sorting': return <SortVisualizer {...props} />;
      case 'searching': return <SearchVisualizer {...props} />;
      default: return null;
    }
  };

  return (
    <main className={`flex-1 h-screen overflow-y-auto flex flex-col items-center p-8 custom-scrollbar min-w-[500px] ${
      isDarkMode ? 'bg-[#0B1020]' : 'bg-slate-50'
    }`}>
      {/* Top Header */}
      <div className={`w-full max-w-5xl mb-6 flex items-center justify-between border-b pb-5 select-none ${
        isDarkMode ? 'border-[#1F2947]' : 'border-slate-200'
      }`}>
        <div>
          <h2 className="text-xl font-extrabold tracking-wide flex items-center gap-2.5">
            <span>{dsInfo.name}</span>
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
              isDarkMode 
                ? 'text-[#4F8CFF] bg-[#4F8CFF]/10 border-[#4F8CFF]/20' 
                : 'text-indigo-600 bg-indigo-50 border-indigo-200'
            }`}>
              {isDashboard ? 'Center Panel' : 'Interactive Playground'}
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            {dsInfo.description}
          </p>
        </div>
      </div>

      {/* Main Visualizer Stage */}
      <div className="flex-1 w-full flex flex-col items-center justify-center mb-6">
        {renderVisualizer()}
      </div>

      {/* Bottom Control Section (hidden in dashboard) */}
      {!isDashboard && (
        <div className={`w-full max-w-5xl flex flex-col items-center gap-6 mt-auto pt-5 border-t ${
          isDarkMode ? 'border-[#1F2947]' : 'border-slate-200'
        }`}>
          {/* Playback controls */}
          <PlaybackControls
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            hasPrevious={hasPrevious}
            hasNext={hasNext}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onReset={handleReset}
            speed={speed}
            setSpeed={setSpeed}
            disabled={currentOp === null}
          />

          {/* Learn By Doing Section */}
          <LearnByDoing quizzes={dsInfo.quizzes} />
        </div>
      )}
    </main>
  );
};
