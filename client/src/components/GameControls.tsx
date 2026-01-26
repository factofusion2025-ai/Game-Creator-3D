import { useState, useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { ChevronsUp, Footprints } from "lucide-react";

interface GameControlsProps {
  onMove: () => void;
  disabled: boolean;
  isGameActive: boolean;
}

export function GameControls({ onMove, disabled, isGameActive }: GameControlsProps) {
  const controls = useAnimation();
  const [isPressed, setIsPressed] = useState(false);

  const handleInteractionStart = () => {
    if (disabled || !isGameActive) return;
    setIsPressed(true);
    controls.start({ scale: 0.95 });
  };

  const handleInteractionEnd = () => {
    if (disabled || !isGameActive) {
      setIsPressed(false);
      controls.start({ scale: 1 });
      return;
    }
    
    setIsPressed(false);
    controls.start({ scale: 1 });
    onMove();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-6 pb-8 bg-gradient-to-t from-black via-black/90 to-transparent z-50 flex justify-center">
      <motion.button
        animate={controls}
        onMouseDown={handleInteractionStart}
        onMouseUp={handleInteractionEnd}
        onMouseLeave={() => { setIsPressed(false); controls.start({ scale: 1 }); }}
        onTouchStart={handleInteractionStart}
        onTouchEnd={handleInteractionEnd}
        disabled={!isGameActive}
        className={`
          relative w-full max-w-sm h-24 md:h-32 rounded-xl 
          font-display text-3xl md:text-5xl font-black tracking-widest uppercase
          transition-colors duration-100 select-none
          flex items-center justify-center gap-4 overflow-hidden group
          ${isGameActive 
            ? 'bg-white text-black hover:bg-gray-100 active:bg-gray-300 shadow-[0_0_30px_rgba(255,255,255,0.2)]' 
            : 'bg-zinc-800 text-zinc-600 cursor-not-allowed border-2 border-zinc-700'}
        `}
      >
        {/* Button Background Patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        {/* Animated Icon */}
        <div className="relative z-10 flex items-center gap-3">
          {isGameActive ? (
            <>
              <Footprints className={`w-8 h-8 md:w-12 md:h-12 ${isPressed ? 'translate-y-1' : ''} transition-transform`} />
              <span>MOVE</span>
              <ChevronsUp className={`w-8 h-8 md:w-12 md:h-12 animate-bounce`} />
            </>
          ) : (
            <span>LOCKED</span>
          )}
        </div>

        {/* Shine effect */}
        {isGameActive && (
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-20" />
        )}
      </motion.button>
    </div>
  );
}
