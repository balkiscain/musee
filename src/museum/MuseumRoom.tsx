import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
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

function ImageCredit({ exhibit }: { exhibit: Exhibit }) {
  return (
    <div className="image-credit">
      <a href={exhibit.imagePageUrl} target="_blank" rel="noreferrer">
        Image: {exhibit.credit}
      </a>
      <a href={exhibit.licenseUrl} target="_blank" rel="noreferrer">
        {exhibit.license}
      </a>
    </div>
  );
}

function ImageFrame({
  exhibit,
  className,
  loading = "lazy",
}: {
  exhibit: Exhibit;
  className: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <img
      className={className}
      src={exhibit.image}
      alt={`${exhibit.title} (${exhibit.year})`}
      loading={loading}
      decoding="async"
    />
  );
}

export default function MuseumRoom({
  roomId,
  exhibitId,
  onOpenExhibit,
  onBackToRoom,
  onBackToHub,
  onNavigateRoom,
}: MuseumRoomProps) {
  const room = rooms.find((item) => item.id === roomId) ?? rooms[0];
  const exhibits = exhibitData.exhibits.filter((item) => item.roomId === room.id);
  const selected = exhibits.find((item) => item.id === exhibitId) ?? exhibits[0];
  const roomIndex = rooms.findIndex((item) => item.id === room.id);
  const previousRoom = rooms[(roomIndex + rooms.length - 1) % rooms.length];
  const nextRoom = rooms[(roomIndex + 1) % rooms.length];

  useEffect(() => {
    if (!exhibitId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onBackToRoom();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [exhibitId, onBackToRoom]);

  if (!selected) {
    return (
      <section className="exhibition-room" aria-label={`${room.name} room`}>
        <button className="museum-back-button" type="button" onClick={onBackToHub}>← All rooms</button>
        <p className="room-error" role="alert">This room's exhibit collection is unavailable.</p>
      </section>
    );
  }

  const neighboring = exhibits.filter((item) => item.id !== selected.id);

  return (
    <section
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
        <p>{room.note} <span>·</span> Five moments that changed our future</p>
      </header>

      <div className="room-gallery">
        <motion.article
          className="room-feature"
          layout
          key={selected.id}
          initial={{ opacity: 0.6, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
        >
          <ImageFrame exhibit={selected} className="room-feature-image" loading="eager" />
          <div className="room-feature-shade" aria-hidden="true" />
          <div className="room-feature-caption">
            <p>{room.number} / EXHIBIT {String(exhibits.findIndex((item) => item.id === selected.id) + 1).padStart(2, "0")}</p>
            <h2>{selected.title}</h2>
            <span>{selected.year} <i>—</i> {selected.people}</span>
            <button type="button" onClick={() => onOpenExhibit(selected.id)}>
              Enter the story <span aria-hidden="true">↗</span>
            </button>
          </div>
          <ImageCredit exhibit={selected} />
        </motion.article>

        <nav className="room-exhibit-list" aria-label={`${room.name} exhibits`}>
          <p className="exhibit-list-label">THE COLLECTION <span>05 EXHIBITS</span></p>
          {neighboring.map((exhibit) => (
            <button
              className="room-exhibit-link"
              type="button"
              key={exhibit.id}
              onClick={() => onOpenExhibit(exhibit.id)}
            >
              <ImageFrame exhibit={exhibit} className="room-exhibit-thumb" />
              <span className="room-exhibit-copy">
                <span className="room-exhibit-year">{exhibit.year}</span>
                <span className="room-exhibit-title">{exhibit.title}</span>
              </span>
              <span className="room-exhibit-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </nav>
      </div>

      <footer className="room-navigation">
        <button type="button" onClick={() => onNavigateRoom(previousRoom.id)}>← {previousRoom.name}</button>
        <span>{room.number} / 06 <i>·</i> {exhibits.length} DISCOVERIES</span>
        <button type="button" onClick={() => onNavigateRoom(nextRoom.id)}>{nextRoom.name} →</button>
      </footer>

      <AnimatePresence>
        {exhibitId && (
          <motion.div
            className="exhibit-detail-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onBackToRoom();
            }}
          >
            <motion.article
              className="exhibit-detail"
              role="dialog"
              aria-modal="true"
              aria-labelledby="exhibit-title"
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.99 }}
              transition={{ duration: 0.35 }}
            >
              <button className="detail-back" type="button" onClick={onBackToRoom}>
                ← Back to {room.name}
              </button>
              <div className="detail-image-wrap">
                <ImageFrame exhibit={selected} className="detail-image" loading="eager" />
                <ImageCredit exhibit={selected} />
              </div>
              <div className="detail-copy">
                <p className="eyebrow"><span /> DISCOVERY / {selected.year}</p>
                <h2 id="exhibit-title">{selected.title}</h2>
                <p className="detail-people">{selected.people}</p>
                <h3>THE MOMENT</h3>
                <p>{selected.context}</p>
                <h3>WHY IT MATTERS</h3>
                <p>{selected.significance}</p>
                <a className="detail-source" href={selected.sourceUrl} target="_blank" rel="noreferrer">
                  Read the source record <span aria-hidden="true">↗</span>
                </a>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
