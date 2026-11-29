import { useEffect, useRef, useState } from "react";
import { createGameScene } from "./game/createGameScene.js";
import { GAME_CONFIG } from "./core/gameConfig.js";

export default function App() {
  const mountRef = useRef(null);
  const [sceneStatus, setSceneStatus] = useState("Preparing the 3D world...");

  useEffect(() => {
    if (!mountRef.current) return undefined;

    let game;
    try {
      game = createGameScene(mountRef.current);
      setSceneStatus("3D scene ready — Milestone 1 foundation");
    } catch (error) {
      console.error("Knowledge Quest could not initialise its 3D scene.", error);
      setSceneStatus("3D renderer unavailable. Check browser WebGL support.");
    }

    return () => game?.dispose();
  }, []);

  return (
    <main className="game-shell">
      <div className="scene-host" ref={mountRef} aria-label="Knowledge Quest 3D scene" />
      <section className="intro-panel">
        <p className="eyebrow">A WORLD BUILT FOR LEARNING</p>
        <h1>Knowledge Quest</h1>
        <p className="intro-copy">
          Four worlds. Forty interconnected levels. Learn, explore, and earn Knowledge Coins.
        </p>
        <div className="world-preview" aria-label="Four planned learning worlds">
          {GAME_CONFIG.worlds.map((world) => (
            <span className={"world-chip world-" + world.id} key={world.id}>
              {world.label}
            </span>
          ))}
        </div>
        <p className="scene-status" role="status">\n          {sceneStatus}\n        </p>
        <p className="milestone-note">Milestone 1 · 3D foundation in progress</p>
      </section>
    </main>
  );
}
