import { motion, AnimatePresence } from "framer-motion";

interface StatusIndicatorProps {
  status: "waiting" | "green" | "red" | "checking";
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const isGreen = status === "green";
  const isRed = status === "red" || status === "checking";

  return (
    <div className="relative flex flex-col items-center justify-center mb-8">
      {/* The Doll / Eye */}
      <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-gray-800 bg-gray-900 shadow-2xl flex items-center justify-center overflow-hidden mb-6 z-10">
        <AnimatePresence mode="wait">
          {isGreen ? (
            <motion.div
              key="green"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-green-500/20 flex items-center justify-center"
            >
              <div className="w-32 h-32 rounded-full bg-secondary blur-xl animate-pulse opacity-50 absolute" />
              <div className="text-6xl md:text-8xl font-black text-secondary z-10 font-display drop-shadow-[0_0_15px_rgba(10,228,72,0.8)]">
                GO
              </div>
            </motion.div>
          ) : isRed ? (
            <motion.div
              key="red"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-red-900/40 flex items-center justify-center"
            >
              <div className="w-full h-full absolute bg-[radial-gradient(circle,rgba(255,0,0,0.5)_0%,rgba(0,0,0,0)_70%)] animate-pulse" />
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-destructive shadow-[0_0_50px_rgba(255,0,0,0.8)] relative z-10 flex items-center justify-center">
                 <div className="w-4 h-4 md:w-6 md:h-6 bg-black rounded-full animate-ping" />
              </div>
            </motion.div>
          ) : (
             <div className="text-muted-foreground font-mono text-xl animate-pulse">WAITING...</div>
          )}
        </AnimatePresence>
        
        {/* Scan lines overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-20 opacity-30"></div>
      </div>

      {/* Status Text */}
      <motion.div 
        animate={{ scale: isRed ? 1.1 : 1 }}
        className="text-center"
      >
        <h2 className={`
          text-4xl md:text-6xl font-black font-display tracking-tighter uppercase
          ${isGreen ? 'text-secondary drop-shadow-[0_0_10px_rgba(10,228,72,0.5)]' : ''}
          ${isRed ? 'text-destructive drop-shadow-[0_0_15px_rgba(255,0,0,0.8)] animate-glitch' : ''}
          ${status === 'waiting' ? 'text-muted-foreground' : ''}
        `}>
          {isGreen ? "GREEN LIGHT" : isRed ? "RED LIGHT" : "READY?"}
        </h2>
      </motion.div>
    </div>
  );
}
