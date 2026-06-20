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
import { TrieVisualizer } from './visualizers/TrieVisualizer';

interface MainCanvasProps {
  activeDS: DSType;
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number | ((prev: number) => number)) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  speed: number;
  setSpeed: (speed: number) => void;
}

export const MainCanvas: React.FC<MainCanvasProps> = ({
  activeDS,
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed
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

  const renderVisualizer = () => {
    const props = {
      currentOp,
      setCurrentOp,
      currentStepIndex,
      setCurrentStepIndex: (idx: number) => setCurrentStepIndex(idx),
      setIsPlaying
    };

    switch (activeDS) {
      case 'arrays': return <ArrayVisualizer {...props} />;
      case 'stack': return <StackVisualizer {...props} />;
      case 'queue': return <QueueVisualizer {...props} />;
      case 'linked-lists': return <LinkedListVisualizer {...props} />;
      case 'trees': return <TreeVisualizer {...props} />;
      case 'graphs': return <GraphVisualizer {...props} />;
      case 'hash-tables': return <HashTableVisualizer {...props} />;
      case 'tries': return <TrieVisualizer {...props} />;
      default: return null;
    }
  };

  return (
    <main className="flex-1 bg-[#0B1020] h-screen overflow-y-auto flex flex-col items-center justify-between p-8 custom-scrollbar min-w-[500px]">
      {/* Top Header */}
      <div className="w-full max-w-5xl mb-8 flex items-center justify-between border-b border-[#1F2947] pb-6 select-none">
        <div>
          <h2 className="text-2xl font-black text-white tracking-wide flex items-center gap-3">
            <span>{dsInfo.name}</span>
            <span className="text-xs font-bold text-[#4F8CFF] bg-[#4F8CFF]/10 px-3 py-1 rounded-full border border-[#4F8CFF]/20">
              Interactive View
            </span>
          </h2>
          <p className="text-sm text-[#8B98B8] mt-2 max-w-3xl leading-relaxed">
            {dsInfo.description}
          </p>
        </div>
      </div>

      {/* Main Visualizer Stage */}
      <div className="flex-1 w-full flex flex-col items-center justify-center mb-12">
        {renderVisualizer()}
      </div>

      {/* Bottom Control Section */}
      <div className="w-full max-w-5xl flex flex-col items-center gap-8 mt-auto pt-6 border-t border-[#1F2947]">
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
    </main>
  );
};
