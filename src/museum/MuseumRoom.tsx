import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import exhibitData from "../data/exhibits.json";
import { rooms } from "./MuseumHub";

type Exhibit = (typeof exhibitData.exhibits)[number];

type MuseumRoomProps = {
  roomId: string;
  exhibitId: string | null;
  onOpenExhibit: (exhibitId: string) => void;
  onBackToRoom: () => void;
  onBackToHub: () => void;
  onNavigateRoom: (roomId: string) => void;
};

function ExhibitFlipCard({ exhibit, index, roomColor }: { exhibit: Exhibit; index: number; roomColor: string }) {
  const [flipped, setFlipped] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <article className={`exhibit-installation exhibit-installation-${index % 2 === 0 ? "left" : "right"}`}>
      <button
        className={`flip-card${flipped ? " is-flipped" : ""}`}
        type="button"
        aria-expanded={flipped}
        aria-label={`${flipped ? "Show photograph for" : "Read details for"} ${exhibit.title}, ${exhibit.year}`}
        onClick={() => setFlipped((current) => !current)}
        style={{ "--exhibit-accent": roomColor } as CSSProperties}
      >
        <span className="flip-card-inner">
          <span className="flip-card-face flip-card-front">
            <img
              src={exhibit.image}
              alt={`${exhibit.title}, ${exhibit.year}`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <span className="flip-front-shade" aria-hidden="true" />
            <span className="flip-front-caption">
              <span className="flip-index">DISCOVERY {String(index + 1).padStart(2, "0")} / {exhibit.year}</span>
              <span className="flip-title">{exhibit.title}</span>
              <span className="flip-prompt">{flipped ? "View photograph" : "Turn to read"} <b aria-hidden="true">↗</b></span>
            </span>
          </span>
          <span className="flip-card-face flip-card-back">
            <span className="flip-back-top">
              <span>{exhibit.year}</span>
              <span>EXHIBIT {String(index + 1).padStart(2, "0")}</span>
            </span>
            <span className="flip-back-content">
              <span className={`timeline-status${exhibit.speculative ? " is-speculative" : ""}`}>
                {exhibit.status}
              </span>
              <h2>{exhibit.title}</h2>
              <span className="flip-people">{exhibit.people}</span>
              <span className="flip-section"><b>{exhibit.speculative ? "Speculative future" : "Historical context"}</b>{exhibit.context}</span>
              <span className="flip-section"><b>Significance</b>{exhibit.significance}</span>
              <span className="flip-attribution">
              <span>Image: {exhibit.credit}</span>
              <span>{exhibit.license}</span>
              </span>
            </span>
            <span className="flip-prompt flip-back-prompt">View photograph <b aria-hidden="true">↺</b></span>
          </span>
        </span>
      </button>
      <motion.div
        className="exhibit-editorial"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="exhibit-kicker"><span /> {String(index + 1).padStart(2, "0")} / {exhibit.year} <b>{exhibit.status}</b></p>
        <h2>{exhibit.title}</h2>
        <p className="exhibit-people">{exhibit.people}</p>
        <p className="exhibit-context">{exhibit.context}</p>
        <div className="exhibit-significance">
          <span>Why it matters</span>
          <p>{exhibit.significance}</p>
        </div>
        {exhibit.sourceUrl && (
          <a className="exhibit-source" href={exhibit.sourceUrl} target="_blank" rel="noreferrer">
            Source record <span aria-hidden="true">↗</span>
          </a>
        )}
      </motion.div>
    </article>
  );
}

export default function MuseumRoom({
  roomId,
  exhibitId: _exhibitId,
  onOpenExhibit: _onOpenExhibit,
  onBackToRoom: _onBackToRoom,
  onBackToHub,
  onNavigateRoom,
}: MuseumRoomProps) {
  const roomRef = useRef<HTMLElement>(null);
  const room = rooms.find((item) => item.id === roomId) ?? rooms[0];
  const exhibits = exhibitData.exhibits.filter((item) => item.roomId === room.id);
  const roomIndex = rooms.findIndex((item) => item.id === room.id);
  const previousRoom = rooms[(roomIndex + rooms.length - 1) % rooms.length];
  const nextRoom = rooms[(roomIndex + 1) % rooms.length];

  useEffect(() => {
    if (roomRef.current) roomRef.current.scrollTop = 0;
  }, [roomId]);

  if (!exhibits.length) {
    return (
      <section className="exhibition-room" aria-label={`${room.name} room`}>
        <button className="museum-back-button" type="button" onClick={onBackToHub}>← All rooms</button>
        <p className="room-error" role="alert">This room's exhibit collection is unavailable.</p>
      </section>
    );
  }

  return (
    <section
      ref={roomRef}
      className={`exhibition-room room-${room.id}`}
      aria-label={`${room.name} room`}
      style={{ "--room-color": room.color } as CSSProperties}
    >
      <div className="room-vignette" aria-hidden="true" />
      <button className="museum-back-button" type="button" onClick={onBackToHub}>
        <span aria-hidden="true">←</span> Central hub
      </button>
      <header className="room-heading">
        <p className="eyebrow"><span /> ROOM {room.number} / SIX WORLDS</p>
        <h1>{room.name}</h1>
        <p>{room.note} <span>·</span> {exhibits.length} discoveries that changed our future</p>
      </header>

      <main className="room-gallery editorial-gallery">
        {exhibits.map((exhibit, index) => (
          <ExhibitFlipCard
            key={exhibit.id}
            exhibit={exhibit}
            index={index}
            roomColor={room.color}
          />
        ))}
      </main>

      <footer className="room-navigation">
        <button type="button" onClick={() => onNavigateRoom(previousRoom.id)}>← {previousRoom.name}</button>
        <span>{room.number} / 06 <i>·</i> {exhibits.length} DISCOVERIES</span>
        <button type="button" onClick={() => onNavigateRoom(nextRoom.id)}>{nextRoom.name} →</button>
      </footer>

    </section>
  );
}
