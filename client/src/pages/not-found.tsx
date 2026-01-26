import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-6 p-8 border border-white/10 bg-black/50 backdrop-blur-xl rounded-lg max-w-md mx-4">
        <div className="flex justify-center">
          <AlertTriangle className="h-16 w-16 text-destructive animate-pulse" />
        </div>
        <h1 className="text-4xl font-bold font-display tracking-widest text-white">404 ERROR</h1>
        <p className="text-muted-foreground font-mono">
          The page you are looking for has been eliminated.
        </p>

        <Link href="/" className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200 font-mono text-sm uppercase tracking-widest">
          Return to Game
        </Link>
      </div>
    </div>
  );
}
