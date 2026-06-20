import React, { useState } from 'react';
import { DSType, OperationState } from './types';
import { Sidebar } from './components/Sidebar';
import { MainCanvas } from './components/MainCanvas';
import { ExplanationPanel } from './components/ExplanationPanel';

export const App: React.FC = () => {
  // Navigation & View State
  const [activeDS, setActiveDS] = useState<DSType>('arrays');
  const [beginnerMode, setBeginnerMode] = useState<boolean>(true); // default ON for friendly learning

  // Operation & Playback State
  const [currentOp, setCurrentOp] = useState<OperationState | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(900); // default 900ms (3x speed level)

  return (
    <div className="flex h-screen w-screen bg-[#0B1020] overflow-hidden font-sans select-none">
      {/* LEFT PANEL: Learning Navigation */}
      <Sidebar
        activeDS={activeDS}
        setActiveDS={setActiveDS}
        beginnerMode={beginnerMode}
        setBeginnerMode={setBeginnerMode}
      />

      {/* CENTER PANEL: Large Visualization Canvas (~70% width) */}
      <MainCanvas
        activeDS={activeDS}
        currentOp={currentOp}
        setCurrentOp={setCurrentOp}
        currentStepIndex={currentStepIndex}
        setCurrentStepIndex={setCurrentStepIndex}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        speed={speed}
        setSpeed={setSpeed}
      />

      {/* RIGHT PANEL: Explanation Panel */}
      <ExplanationPanel
        activeDS={activeDS}
        currentOp={currentOp}
        currentStepIndex={currentStepIndex}
        beginnerMode={beginnerMode}
      />
    </div>
  );
};

export default App;
