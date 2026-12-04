import { Canvas } from "@react-three/fiber";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Suspense, useEffect, useRef, useState } from "react";
import MuseumHub from "./museum/MuseumHub";
import MuseumRoom from "./museum/MuseumRoom";
import MuseumScene from "./scene/MuseumScene";

export type Stage = "landing" | "intro" | "complete" | "hub" | "room" | "detail";

const story = [
  "Humanity once stood at a crossroads.",
  "Between 2006 and 2046, the impossible became possible.",
  "Scientists, inventors and dreamers changed the course of civilization.",
  "Discover the achievements that transformed our world.",
  "Welcome to Museum 2046.",
] as const;

function SceneFallback() {
  return (
    <div className="scene-fallback" role="status">
      <span className="fallback-orb" aria-hidden="true" />
      <p>THE ARCHIVE IS STILL HERE</p>
      <span>3D viewing is unavailable on this device. You can still begin the journey.</span>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-mark" aria-hidden="true" />
      <span>Opening the archive</span>
      <span className="loading-dots" aria-hidden="true">···</span>
    </div>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [stage, setStage] = useState<Stage>("landing");
  const [step, setStep] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [activeRoom, setActiveRoom] = useState<string | null>(null);
  const [activeExhibit, setActiveExhibit] = useState<string | null>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const completeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sceneReady) return;
    const timeout = window.setTimeout(() => {
      setTimedOut(true);
    }, 12000);
    return () => window.clearTimeout(timeout);
  }, [sceneReady]);

  const begin = () => {
    setStep(0);
    setStage("intro");
  };

  const advance = () => {
    if (step === story.length - 1) {
      setStage("complete");
      return;
    }
    setStep((current) => Math.min(current + 1, story.length - 1));
  };

  const skip = () => {
    setStep(story.length - 1);
    setStage("complete");
  };

  const returnToLanding = () => {
    setStep(0);
    setStage("landing");
  };

  const enterMuseum = () => setStage("hub");

  const enterRoom = (roomId: string) => {
    setActiveRoom(roomId);
    setActiveExhibit(null);
    setStage("room");
  };

  const returnToHub = () => {
    setActiveRoom(null);
    setActiveExhibit(null);
    setStage("hub");
  };

  const openExhibit = (exhibitId: string) => {
    setActiveExhibit(exhibitId);
    setStage("detail");
  };

  const returnToRoom = () => {
    setActiveExhibit(null);
    setStage("room");
  };

  const navigateRoom = (roomId: string) => {
    setActiveRoom(roomId);
    setActiveExhibit(null);
    setStage("room");
  };

  const showLoading = !sceneReady && !sceneFailed && !timedOut;
  const showError = sceneFailed || timedOut;

  return (
    <main className="museum-shell">
      <div className="ambient-wash" aria-hidden="true" />
      <div className="scene-wrap" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 14], fov: 38, near: 0.1, far: 80 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            if (gl.getContext().isContextLost()) setSceneFailed(true);
            else {
              setTimedOut(false);
              setSceneReady(true);
            }
          }}
          fallback={<SceneFallback />}
          frameloop={prefersReducedMotion ? "demand" : "always"}
        >
          <Suspense fallback={null}>
            <MuseumScene stage={stage} activeRoom={activeRoom} reducedMotion={prefersReducedMotion} />
          </Suspense>
        </Canvas>
      </div>
      <div className="edge-shade" aria-hidden="true" />

      <header className="topline">
        <a className="museum-wordmark" href="#home" aria-label="Museum 2046 home" onClick={(event) => {
          event.preventDefault();
          returnToLanding();
        }}>
          <span className="wordmark-symbol" aria-hidden="true">M</span>
          <span>MUSEUM <b>2046</b></span>
        </a>
        <div className="topline-note"><span className="status-dot" /> A LIVING ARCHIVE OF HUMANITY</div>
      </header>

      {showLoading && <LoadingState />}
      {showError && (
        <div className="scene-message" role="status" aria-live="polite">
          <span className="message-mark" aria-hidden="true">✦</span>
          <p>THE ARCHIVE IS STILL HERE</p>
          <span>3D viewing is unavailable, but the journey is ready when you are.</span>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {stage === "landing" && (
          <motion.section
            key="landing"
            className="landing-content"
            aria-labelledby="landing-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow"><span /> MUSEUM / DEEP-TIME ARCHIVE</p>
            <h1 id="landing-title">Humanity's<br /><em>Greatest Journey</em></h1>
            <p className="hero-subtitle">Forty years of discoveries. One extraordinary future.</p>
            <button className="journey-button" type="button" onClick={begin}>
              <span>Begin Your Journey</span>
              <span className="button-arrow" aria-hidden="true">↗</span>
            </button>
            <p className="quiet-note">A story four decades in the making</p>
          </motion.section>
        )}

        {stage === "intro" && (
          <motion.section
            key={`intro-${step}`}
            className="story-content"
            aria-label="Museum introduction"
            aria-live="polite"
            aria-atomic="true"
            onAnimationComplete={() => nextButton.current?.focus()}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.56, ease: "easeOut" }}
          >
            <p className="eyebrow"><span /> THE STORY SO FAR</p>
            <p className="story-sentence">{story[step]}</p>
            <div className="story-progress">
              <div className="progress-meta">
                <span>INTRODUCTION</span>
                <span>{String(step + 1).padStart(2, "0")} <i>/</i> {String(story.length).padStart(2, "0")}</span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Introduction progress"
                aria-valuemin={1}
                aria-valuemax={story.length}
                aria-valuenow={step + 1}
              >
                <motion.span
                  className="progress-fill"
                  initial={false}
                  animate={{ scaleX: (step + 1) / story.length }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
                />
              </div>
            </div>
            <div className="story-actions">
              <button ref={nextButton} className="text-button" type="button" onClick={advance}>
                {step === story.length - 1 ? "Complete introduction" : "Continue"}
                <span aria-hidden="true"> →</span>
              </button>
              <button className="skip-button" type="button" onClick={skip}>Skip introduction</button>
            </div>
          </motion.section>
        )}

        {stage === "complete" && (
          <motion.section
            key="complete"
            className="story-content complete-content"
            aria-label="Introduction complete"
            aria-live="polite"
            onAnimationComplete={() => completeButton.current?.focus()}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <p className="eyebrow"><span /> THE ARCHIVE IS OPEN</p>
            <p className="story-sentence">{story[story.length - 1]}</p>
            <p className="complete-note">Your journey through four decades of discovery begins here.</p>
            <button ref={completeButton} className="text-button" type="button" onClick={enterMuseum}>
              Enter the Museum <span aria-hidden="true">↗</span>
            </button>
          </motion.section>
        )}

        {stage === "hub" && (
          <MuseumHub onSelectRoom={enterRoom} onReturnHome={returnToLanding} />
        )}

        {(stage === "room" || stage === "detail") && activeRoom && (
          <MuseumRoom
            roomId={activeRoom}
            exhibitId={stage === "detail" ? activeExhibit : null}
            onOpenExhibit={openExhibit}
            onBackToRoom={returnToRoom}
            onBackToHub={returnToHub}
            onNavigateRoom={navigateRoom}
          />
        )}
      </AnimatePresence>

      <footer className="bottomline">
        <span>40° 46′ N &nbsp;·&nbsp; DEEP-TIME ARCHIVE</span>
        <span className="footer-center">2006 <i>—</i> 2046</span>
        <span className="footer-right">A MUSEUM FOR WHAT COMES NEXT</span>
      </footer>
    </main>
  );
}
