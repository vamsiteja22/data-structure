import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  RotateCcw,
  Gauge
} from 'lucide-react';

interface PlaybackControlsProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onReset: () => void;
  speed: number; // e.g. 1000ms base
  setSpeed: (val: number) => void;
  disabled?: boolean;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  setIsPlaying,
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
  onReset,
  speed,
  setSpeed,
  disabled = false
}) => {
  // Speed maps: Slider from 1 (slow, 1500ms) to 5 (fast, 300ms)
  // Let's use a simple 1 to 5 scale
  const handleSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    // 1 -> 1500, 2 -> 1200, 3 -> 900, 4 -> 600, 5 -> 300
    setSpeed(1800 - val * 300);
  };

  const getSpeedLevel = () => {
    return (1800 - speed) / 300;
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#131A2E] border border-[#1F2947] rounded-2xl shadow-xl select-none max-w-3xl mx-auto w-full">
      {/* Left controls: Prev, Play/Pause, Next, Reset */}
      <div className="flex items-center gap-2">
        <button
          onClick={onReset}
          disabled={disabled}
          className="p-3 bg-[#1C2646] hover:bg-[#26335D] disabled:opacity-40 disabled:hover:bg-[#1C2646] text-[#8B98B8] hover:text-white rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed"
          title="Reset Animation"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <div className="h-6 w-[1px] bg-[#1F2947] mx-1" />

        <button
          onClick={onPrevious}
          disabled={disabled || !hasPrevious}
          className="p-3 bg-[#1C2646] hover:bg-[#26335D] disabled:opacity-40 disabled:hover:bg-[#1C2646] text-[#8B98B8] hover:text-white rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed"
          title="Previous Step"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={disabled || (!isPlaying && !hasNext)}
          className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 text-white transition-all shadow-lg cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            isPlaying 
              ? 'bg-amber-500 hover:bg-amber-400 shadow-amber-500/20' 
              : 'bg-[#4F8CFF] hover:bg-[#3B7BFF] shadow-[#4F8CFF]/25'
          }`}
          title={isPlaying ? 'Pause Animation' : 'Play Animation'}
        >
          {isPlaying ? (
            <>
              <Pause className="w-5 h-5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              <span>Play</span>
            </>
          )}
        </button>

        <button
          onClick={onNext}
          disabled={disabled || !hasNext}
          className="p-3 bg-[#1C2646] hover:bg-[#26335D] disabled:opacity-40 disabled:hover:bg-[#1C2646] text-[#8B98B8] hover:text-white rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed"
          title="Next Step"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      {/* Right controls: Speed Slider */}
      <div className="flex items-center gap-4 bg-[#0B1020] px-4 py-2.5 rounded-xl border border-[#1F2947]">
        <div className="flex items-center gap-2 text-[#8B98B8]">
          <Gauge className="w-4 h-4 text-[#4F8CFF]" />
          <span className="text-xs font-semibold uppercase tracking-wider">Speed</span>
        </div>
        
        <input
          type="range"
          min="1"
          max="5"
          step="1"
          value={getSpeedLevel()}
          onChange={handleSpeedChange}
          className="w-28 accent-[#4F8CFF] bg-[#1C2646] rounded-lg cursor-pointer h-2"
        />

        <span className="text-xs font-mono font-bold text-white w-8 text-right">
          {getSpeedLevel()}x
        </span>
      </div>
    </div>
  );
};
