import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const rooms = [
  { id: "planet-climate", number: "01", name: "Planet & Climate", note: "A changing home", color: "#a9e3d2" },
  { id: "human-health", number: "02", name: "Human Health", note: "The body, understood", color: "#e8a9b5" },
  { id: "intelligence-technology", number: "03", name: "Intelligence & Technology", note: "Tools that think", color: "#9cbcff" },
  { id: "beyond-earth", number: "04", name: "Beyond Earth", note: "Worlds beyond our own", color: "#c5a5f2" },
  { id: "way-we-live", number: "05", name: "The Way We Live", note: "Everyday futures", color: "#edc28a" },
  { id: "human-creativity", number: "06", name: "Human Creativity", note: "Making meaning", color: "#e7a7d6" },
] as const;

type MuseumHubProps = {
  onSelectRoom: (roomId: string) => void;
  onReturnHome: () => void;
};

export default function MuseumHub({ onSelectRoom, onReturnHome }: MuseumHubProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.section
      className="museum-hub"
      aria-labelledby="hub-title"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hub-heading">
        <p className="eyebrow"><span /> THE MUSEUM / 2046</p>
        <h1 id="hub-title">Choose a <em>doorway.</em></h1>
        <p className="hub-intro">Six rooms. Forty years of humanity, gathered in one place.</p>
      </div>
      <nav className="portal-constellation" aria-label="Museum rooms">
        {rooms.map((room, index) => (
          <button
            className={`portal-choice portal-choice-${index + 1}`}
            key={room.id}
            style={{ "--portal-color": room.color } as CSSProperties}
            type="button"
            onClick={() => onSelectRoom(room.id)}
          >
            <span className="portal-number">{room.number} <i>—</i> 06</span>
            <span className="portal-name">{room.name}</span>
            <span className="portal-note">{room.note}</span>
            <span className="portal-enter" aria-hidden="true">↗</span>
          </button>
        ))}
      </nav>
      <div className="hub-footer">
        <span className="hub-progress"><i /> SIX WORLDS AWAIT</span>
        <button type="button" className="hub-home-link" onClick={onReturnHome}>← Return to the beginning</button>
      </div>
    </motion.section>
  );
}
