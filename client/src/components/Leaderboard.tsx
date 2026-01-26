import { useScores } from "@/hooks/use-scores";
import { motion } from "framer-motion";
import { Trophy, Loader2, AlertCircle } from "lucide-react";

export function Leaderboard() {
  const { data: scores, isLoading, error } = useScores();

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-4 text-destructive gap-2 border border-destructive/20 bg-destructive/10 rounded">
        <AlertCircle className="w-5 h-5" />
        <span>Failed to load scores</span>
      </div>
    );
  }

  // Sort scores descending (higher is better? Or time based? Implementation note says "Fastest Win Time")
  // Let's assume higher score = faster time for now or just display raw score
  // If score is time, lower is better. Let's sort by score ascending (assuming score = ms)
  const sortedScores = [...(scores || [])].sort((a, b) => a.score - b.score).slice(0, 10);

  return (
    <div className="w-full max-w-md mx-auto mt-8 border-2 border-primary/20 bg-black/40 backdrop-blur-md p-6 relative overflow-hidden group">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary" />

      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <Trophy className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold font-display tracking-widest text-white">
          HALL OF SURVIVORS
        </h2>
      </div>

      <div className="space-y-3">
        {sortedScores.length === 0 ? (
          <p className="text-muted-foreground text-center py-4 font-mono">No survivors yet...</p>
        ) : (
          sortedScores.map((entry, index) => (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between font-mono text-sm md:text-base border-b border-white/5 pb-2 last:border-0"
            >
              <div className="flex items-center gap-4">
                <span className={`
                  w-6 h-6 flex items-center justify-center font-bold
                  ${index === 0 ? 'text-yellow-400' : 
                    index === 1 ? 'text-gray-300' : 
                    index === 2 ? 'text-amber-700' : 'text-muted-foreground'}
                `}>
                  #{index + 1}
                </span>
                <span className="text-white/90">{entry.playerName}</span>
              </div>
              <span className="text-secondary font-bold">
                {(entry.score / 1000).toFixed(2)}s
              </span>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
