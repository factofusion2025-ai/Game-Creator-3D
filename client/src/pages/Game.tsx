import { useState, useEffect, useRef } from "react";
import { useSubmitScore } from "@/hooks/use-scores";
import { StatusIndicator } from "@/components/StatusIndicator";
import { GameControls } from "@/components/GameControls";
import { Leaderboard } from "@/components/Leaderboard";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, Skull, Trophy, Volume2, VolumeX } from "lucide-react";
import { Link } from "wouter";

// Game Constants
const WINNING_SCORE = 100;
const STEP_SIZE = 4; // Percent per step

type GameState = "start" | "playing" | "gameover" | "win";
type LightState = "waiting" | "green" | "red" | "checking";

export default function Game() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [lightState, setLightState] = useState<LightState>("waiting");
  const [progress, setProgress] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [playerName, setPlayerName] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const { mutate: submitScore } = useSubmitScore();
  
  // Refs for timers to clear them properly
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const lightTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Audio Context (simulated for now with simplistic cues if we had assets)
  // Just visual for MVP but structure is here

  // --- Game Loop Logic ---

  const startGame = () => {
    if (!playerName.trim()) return;
    
    setGameState("playing");
    setProgress(0);
    setStartTime(Date.now());
    setEndTime(null);
    setLightState("green"); // Always start with Green
    scheduleNextLightChange("green");
  };

  const scheduleNextLightChange = (current: "green" | "red") => {
    if (lightTimerRef.current) clearTimeout(lightTimerRef.current);

    // Random durations:
    // Green: 2000ms - 4500ms
    // Red: 2000ms - 3500ms
    const duration = current === "green" 
      ? Math.random() * 2500 + 2000 
      : Math.random() * 1500 + 2000;

    lightTimerRef.current = setTimeout(() => {
      const next = current === "green" ? "red" : "green";
      setLightState(next);
      scheduleNextLightChange(next);
    }, duration);
  };

  const handleMove = () => {
    if (gameState !== "playing") return;

    if (lightState === "red" || lightState === "checking") {
      handleGameOver();
    } else {
      const newProgress = Math.min(progress + STEP_SIZE, WINNING_SCORE);
      setProgress(newProgress);
      if (newProgress >= WINNING_SCORE) {
        handleWin();
      }
    }
  };

  const handleGameOver = () => {
    setGameState("gameover");
    setLightState("waiting");
    if (lightTimerRef.current) clearTimeout(lightTimerRef.current);
    
    // Vibrate device if supported
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  };

  const handleWin = () => {
    setGameState("win");
    setLightState("waiting");
    const finishedAt = Date.now();
    setEndTime(finishedAt);
    
    if (lightTimerRef.current) clearTimeout(lightTimerRef.current);

    if (startTime) {
      const durationMs = finishedAt - startTime;
      submitScore({ 
        playerName: playerName || "Player 456", 
        score: durationMs 
      });
    }

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0AE448', '#FFFFFF']
    });
  };

  const resetGame = () => {
    setGameState("start");
    setProgress(0);
    setLightState("waiting");
    if (lightTimerRef.current) clearTimeout(lightTimerRef.current);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (lightTimerRef.current) clearTimeout(lightTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden flex flex-col relative font-sans">
      {/* Background Ambience */}
      <div className={`
        absolute inset-0 pointer-events-none transition-colors duration-300 z-0
        ${lightState === 'red' ? 'bg-destructive/10' : ''}
        ${lightState === 'green' ? 'bg-secondary/5' : ''}
        ${gameState === 'gameover' ? 'bg-destructive/20 animate-pulse' : ''}
      `} />

      {/* Header / Top Bar */}
      <div className="relative z-20 flex items-center justify-between p-4 md:p-6 border-b border-white/5 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded flex items-center justify-center text-white font-black text-lg border-2 border-white/20">
            ○
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded flex items-center justify-center text-white font-black text-lg border-2 border-white/20">
            △
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded flex items-center justify-center text-white font-black text-lg border-2 border-white/20">
            □
          </div>
        </div>
        
        <button 
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 text-muted-foreground hover:text-white transition-colors"
        >
          {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative z-10 flex flex-col overflow-y-auto pb-32">
        <div className="container mx-auto max-w-2xl px-4 py-8 flex-1 flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            {gameState === "start" && (
              <motion.div 
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center text-center space-y-8"
              >
                <div className="space-y-2">
                  <h1 className="text-5xl md:text-7xl font-black font-display tracking-tighter text-white">
                    RED LIGHT <br/>
                    <span className="text-secondary text-glow">GREEN LIGHT</span>
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground font-mono max-w-md mx-auto">
                    Only move when the light is GREEN. <br/>
                    Moving on RED leads to elimination.
                  </p>
                </div>

                <div className="w-full max-w-xs space-y-4">
                  <input
                    type="text"
                    placeholder="ENTER PLAYER NAME"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value.toUpperCase())}
                    className="w-full bg-black/50 border-2 border-white/20 text-white text-center p-4 rounded font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-white/20 uppercase tracking-widest"
                    maxLength={10}
                  />
                  
                  <button
                    onClick={startGame}
                    disabled={!playerName.trim()}
                    className="w-full group relative px-8 py-4 bg-primary text-white font-bold font-display text-xl tracking-widest uppercase hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden transition-all"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <Play className="w-5 h-5 fill-current" />
                      Start Game
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </button>
                </div>

                <Leaderboard />
              </motion.div>
            )}

            {gameState === "playing" && (
              <motion.div
                key="playing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex flex-col items-center"
              >
                <StatusIndicator status={lightState} />
                
                {/* Progress Bar */}
                <div className="w-full max-w-md space-y-2 mb-8">
                  <div className="flex justify-between text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    <span>Start</span>
                    <span>Finish Line</span>
                  </div>
                  <div className="h-4 bg-gray-900 rounded-full overflow-hidden border border-white/10 relative">
                    <motion.div 
                      className="h-full bg-secondary shadow-[0_0_10px_rgba(10,228,72,0.5)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                    {/* Grid lines on progress bar */}
                    <div className="absolute inset-0 grid grid-cols-10 divide-x divide-black/20 pointer-events-none">
                       {[...Array(9)].map((_, i) => <div key={i} />)}
                    </div>
                  </div>
                  <div className="text-right font-mono text-secondary text-sm">
                    {Math.round(progress)}%
                  </div>
                </div>

                <div className="text-center font-mono text-sm text-white/40 animate-pulse">
                  TAP 'MOVE' BUTTON REPEATEDLY
                </div>
              </motion.div>
            )}

            {gameState === "gameover" && (
              <motion.div
                key="gameover"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center text-center space-y-8"
              >
                <Skull className="w-24 h-24 text-destructive animate-pulse" />
                <h1 className="text-6xl md:text-8xl font-black font-display text-destructive tracking-widest uppercase glitch-text">
                  ELIMINATED
                </h1>
                <p className="font-mono text-white/60">
                  Player {playerName || "Unknown"} moved on Red Light.
                </p>
                
                <button
                  onClick={resetGame}
                  className="px-8 py-3 bg-white text-black font-bold font-display text-lg uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center gap-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  Try Again
                </button>
              </motion.div>
            )}

            {gameState === "win" && (
              <motion.div
                key="win"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center text-center space-y-8"
              >
                <Trophy className="w-24 h-24 text-yellow-400 animate-bounce" />
                <h1 className="text-5xl md:text-7xl font-black font-display text-secondary tracking-widest uppercase">
                  YOU SURVIVED
                </h1>
                <div className="bg-white/10 p-6 rounded border border-white/20 backdrop-blur-md">
                  <p className="font-mono text-white/60 text-sm uppercase mb-2">Time Elapsed</p>
                  <p className="text-4xl font-mono font-bold text-white">
                    {endTime && startTime ? ((endTime - startTime) / 1000).toFixed(2) : "0.00"}s
                  </p>
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={resetGame}
                    className="px-8 py-3 bg-secondary text-black font-bold font-display text-lg uppercase tracking-widest hover:bg-secondary/90 transition-colors flex items-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Play Again
                  </button>
                </div>
                
                <Leaderboard />
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Persistent Game Controls (only visible when playing) */}
      <AnimatePresence>
        {gameState === "playing" && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="z-50"
          >
            <GameControls 
              onMove={handleMove} 
              disabled={false} 
              isGameActive={gameState === "playing"} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
