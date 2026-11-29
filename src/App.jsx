import { useEffect, useRef, useState } from "react";
import { createGameScene } from "./game/createGameScene.js";
import { GAME_CONFIG } from "./core/gameConfig.js";
import _MathematicsChallenge from "./ui/MathematicsChallenge.jsx";

export default function App() {
  const mountRef = useRef(null);
  const [sceneStatus, setSceneStatus] = useState("Preparing the 3D world...");
  const [focusedPortal, setFocusedPortal] = useState(null);
  const [selectedWorld, setSelectedWorld] = useState(null);

  useEffect(() => {
    if (!mountRef.current) return undefined;

    let game;
    try {
      game = createGameScene(mountRef.current, {
        onStatus: setSceneStatus,
        onPortalFocus: setFocusedPortal,
        onPortalEnter: (portal) => setSelectedWorld(portal)
      });
      setSceneStatus("Knowledge Hub ready · Explore the island.");
    } catch (error) {
      console.error("Knowledge Quest could not initialise its 3D scene.", error);
      setSceneStatus("3D renderer unavailable. Check browser WebGL support.");
    }

    return () => game?.dispose();
  }, []);

  const closeWorld = () => setSelectedWorld(null);

  return (
    <main className="game-shell">
      <div className="scene-host" ref={mountRef} aria-label="Knowledge Quest 3D scene" />
      <header className="top-bar">
        <div className="brand-lockup">
          <span className="brand-mark">KQ</span>
          <div>
            <p className="brand-kicker">THE LEARNING ADVENTURE</p>
            <h1>Knowledge Quest</h1>
          </div>
        </div>
        <div className="hub-badge">
          <span className="online-dot" />
          KNOWLEDGE HUB
        </div>
      </header>

      <section className="world-panel" aria-label="Learning portals">
        <p className="panel-kicker">CHOOSE YOUR ADVENTURE</p>
        <h2>Four worlds. One quest.</h2>
        <p className="panel-copy">
          Click the world to activate controls. Walk to a portal and press <kbd>E</kbd> to enter.
        </p>
        <div className="portal-list">
          {GAME_CONFIG.worlds.map((world) => (
            <button
              type="button"
              className={`portal-item portal-item-${world.id} ${
                focusedPortal?.id === world.id ? "is-focused" : ""
              }`}
              key={world.id}
              data-testid={`portal-${world.id}`}
              onClick={() => setSelectedWorld(world)}
              aria-label={`Enter ${world.label} world`}
            >
              <span className="portal-dot" />
              <span>{world.label}</span>
              {focusedPortal?.id === world.id && <span className="portal-hint">PRESS E</span>}
            </button>
          ))}
        </div>
        <p className="scene-status" role="status" aria-live="polite">
          {sceneStatus}
        </p>
      </section>

      <aside className="controls-panel" aria-label="Game controls">
        <div className="control-group">
          <span className="control-title">MOVE</span>
          <div className="key-cluster" aria-label="W A S D keys">
            <kbd>W</kbd>
            <div>
              <kbd>A</kbd>
              <kbd>S</kbd>
              <kbd>D</kbd>
            </div>
          </div>
        </div>
        <div className="control-divider" />
        <div className="control-group">
          <span className="control-title">LOOK</span>
          <span className="mouse-symbol">↗</span>
          <span className="control-caption">Mouse / drag</span>
        </div>
        <div className="control-divider" />
        <div className="control-group">
          <span className="control-title">ENTER</span>
          <kbd className="wide-key">E</kbd>
          <span className="control-caption">Near a portal</span>
        </div>
      </aside>

      {selectedWorld?.id === "mathematics" ? (
        <_MathematicsChallenge onClose={closeWorld} />
      ) : selectedWorld ? (
        <div className="modal-backdrop" role="presentation" onClick={closeWorld}>
          <section
            className="portal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portal-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="panel-kicker">PORTAL DISCOVERED</p>
            <h2 id="portal-modal-title">{selectedWorld.label}</h2>
            <p>
              This world entrance is ready for its next development milestone. Your adventure will
              begin here.
            </p>
            <button type="button" onClick={closeWorld}>
              Back to the Knowledge Hub
            </button>
          </section>
        </div>
      ) : null}
      <div className="bottom-note">MILESTONE 1 · THE HUB IS YOURS TO EXPLORE</div>
    </main>
  );
}
