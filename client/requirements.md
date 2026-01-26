## Packages
framer-motion | Essential for the tension-building animations (doll turning, elimination effects)
canvas-confetti | For the "You Survived" celebration effect
lucide-react | Icons for UI elements (already in base, but emphasizing use)

## Notes
- Game logic is client-side state driven (Red/Green light timers).
- High scores are persisted to backend via `api.scores.create`.
- Audio context might be needed for sound effects (simulated with standard Web Audio API or HTML5 Audio if assets provided, will stick to visual cues primarily for MVP reliability).
