import React, { useState, useEffect } from 'react';
import { DSType, OperationState } from './types';
import { Sidebar } from './components/Sidebar';
import { MainCanvas } from './components/MainCanvas';
import { ExplanationPanel } from './components/ExplanationPanel';

export const App: React.FC = () => {
  // Navigation & View State
  const [activeDS, setActiveDS] = useState<DSType>('arrays');
  const [beginnerMode, setBeginnerMode] = useState<boolean>(true); // default ON for friendly learning
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Operation & Playback State
  const [currentOp, setCurrentOp] = useState<OperationState | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(900); // default 900ms (3x speed level)

  // Progress Tracking State
  const [visualizedDS, setVisualizedDS] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('visualizedDS') || '[]');
    } catch {
      return [];
    }
  });

  // Track visited data structures
  useEffect(() => {
    if (activeDS !== 'dashboard') {
      setVisualizedDS(prev => {
        if (!prev.includes(activeDS)) {
          const next = [...prev, activeDS];
          localStorage.setItem('visualizedDS', JSON.stringify(next));
          return next;
        }
        return prev;
      });
    }
  }, [activeDS]);

  return (
    <div className={`flex h-screen w-screen overflow-hidden font-sans select-none transition-colors duration-200 ${
      isDarkMode ? 'dark bg-[#0B1020] text-white' : 'bg-slate-50 text-slate-800'
    }`}>
      {/* LEFT PANEL: Learning Navigation */}
      <Sidebar
        activeDS={activeDS}
        setActiveDS={setActiveDS}
        beginnerMode={beginnerMode}
        setBeginnerMode={setBeginnerMode}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        visualizedDS={visualizedDS}
      />

      {/* CENTER PANEL: Large Visualization Canvas (~70% width) */}
      <MainCanvas
        activeDS={activeDS}
        setActiveDS={setActiveDS}
        currentOp={currentOp}
        setCurrentOp={setCurrentOp}
        currentStepIndex={currentStepIndex}
        setCurrentStepIndex={setCurrentStepIndex}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        speed={speed}
        setSpeed={setSpeed}
        isDarkMode={isDarkMode}
        visualizedDS={visualizedDS}
      />

      {/* RIGHT PANEL: Explanation Panel */}
      <ExplanationPanel
        activeDS={activeDS}
        currentOp={currentOp}
        currentStepIndex={currentStepIndex}
        beginnerMode={beginnerMode}
        isDarkMode={isDarkMode}
      />
    </div>
  );
};

export default App;

