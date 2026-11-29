import * as THREE from "three";
import { createKnowledgeHub } from "../worlds/createKnowledgeHub.js";
import { createPlayer } from "../player/createPlayer.js";
import {
  clampToIsland,
  findNearestPortal,
  getMovementVector,
  PLAYER_TUNING,
  resolveObstacleCollision
} from "../player/playerMath.js";

const CAMERA_CONFIG = Object.freeze({
  distance: 6.8,
  height: 3.1,
  sensitivity: 0.0022,
  minPitch: -0.18,
  maxPitch: 0.72
});

function isTypingTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function createGameScene(container, callbacks = {}) {
  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8eafc2");
  scene.fog = new THREE.Fog("#8eafc2", 34, 82);

  const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 140);
  camera.position.set(0, 4.2, CAMERA_CONFIG.distance);
  camera.lookAt(0, 1, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-label", "Interactive Knowledge Quest 3D world");
  renderer.domElement.setAttribute("data-testid", "knowledge-quest-canvas");
  renderer.domElement.tabIndex = 0;
  renderer.domElement.focus({ preventScroll: true });

  scene.add(new THREE.HemisphereLight(0xe6f4ff, 0x526b58, 1.9));
  const sunlight = new THREE.DirectionalLight(0xffe7c4, 2.6);
  sunlight.position.set(-9, 18, 11);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1536, 1536);
  sunlight.shadow.camera.left = -18;
  sunlight.shadow.camera.right = 18;
  sunlight.shadow.camera.top = 18;
  sunlight.shadow.camera.bottom = -18;
  scene.add(sunlight);

  const fillLight = new THREE.DirectionalLight(0x8ecbff, 0.7);
  fillLight.position.set(12, 8, -12);
  scene.add(fillLight);

  const hub = createKnowledgeHub();
  scene.add(hub.group);
  const player = createPlayer();
  scene.add(player);

  const keys = new Set();
  const handledKeyboardEvents = new WeakSet();
  let cameraYaw = 0;
  let cameraPitch = 0.22;
  let pointerLocked = false;
  let dragging = false;
  let lastPointer = null;
  let nearestPortalId = null;
  let disposed = false;
  let frameId = 0;

  const updateStatus = (message) => callbacks.onStatus?.(message);
  const updateFocus = (portal) => {
    const nextId = portal?.id ?? null;
    if (nextId !== nearestPortalId) {
      nearestPortalId = nextId;
      callbacks.onPortalFocus?.(portal ?? null);
    }
  };

  const clearKeys = () => keys.clear();
  const onKeyDown = (event) => {
    if (handledKeyboardEvents.has(event)) return;
    handledKeyboardEvents.add(event);
    if (isTypingTarget(event.target)) return;
    const key = event.key.toLowerCase();
    if (
      ["w", "a", "s", "d", "e", "arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(
        key
      )
    ) {
      event.preventDefault();
    }
    keys.add(key);
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
      updateStatus("Movement controls active.");
    }
    if (key === "e" && !event.repeat) {
      const nearest = findNearestPortal(player.position, hub.portals);
      if (nearest) callbacks.onPortalEnter?.(nearest.portal);
    }
  };
  const onKeyUp = (event) => {
    if (handledKeyboardEvents.has(event)) return;
    handledKeyboardEvents.add(event);
    keys.delete(event.key.toLowerCase());
    if (keys.size === 0) updateStatus("Explore the island · WASD to move.");
  };
  const onBlur = () => {
    clearKeys();
    dragging = false;
  };

  const requestPointerLock = () => {
    if (typeof renderer.domElement.requestPointerLock === "function") {
      try {
        const result = renderer.domElement.requestPointerLock();
        result?.catch?.(() => {
          updateStatus("Mouse lock unavailable — drag the scene to look around.");
        });
      } catch {
        updateStatus("Mouse lock unavailable — drag the scene to look around.");
      }
    }
  };

  const onPointerLockChange = () => {
    pointerLocked = document.pointerLockElement === renderer.domElement;
    if (pointerLocked) {
      dragging = false;
      updateStatus("Mouse camera active · press Escape to release.");
    }
  };
  const onPointerDown = (event) => {
    renderer.domElement.focus({ preventScroll: true });
    if (pointerLocked) return;
    dragging = true;
    lastPointer = { x: event.clientX, y: event.clientY };
    renderer.domElement.setPointerCapture?.(event.pointerId);
  };
  const onPointerUp = () => {
    dragging = false;
    lastPointer = null;
  };
  const rotateCamera = (movementX, movementY) => {
    cameraYaw -= movementX * CAMERA_CONFIG.sensitivity;
    cameraPitch = THREE.MathUtils.clamp(
      cameraPitch + movementY * CAMERA_CONFIG.sensitivity,
      CAMERA_CONFIG.minPitch,
      CAMERA_CONFIG.maxPitch
    );
  };
  const onPointerMove = (event) => {
    if (!pointerLocked && dragging && lastPointer) {
      rotateCamera(event.clientX - lastPointer.x, event.clientY - lastPointer.y);
      lastPointer = { x: event.clientX, y: event.clientY };
    }
  };
  const onMouseMove = (event) => {
    if (pointerLocked) rotateCamera(event.movementX, event.movementY);
  };

  renderer.domElement.addEventListener("click", requestPointerLock);
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", onPointerUp);
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("keydown", onKeyDown);
  renderer.domElement.addEventListener("keyup", onKeyUp);
  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("pointerlockchange", onPointerLockChange);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);

  const resizeObserver = new ResizeObserver(() => {
    const nextWidth = Math.max(container.clientWidth, 1);
    const nextHeight = Math.max(container.clientHeight, 1);
    camera.aspect = nextWidth / nextHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(nextWidth, nextHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  });
  resizeObserver.observe(container);

  const clock = new THREE.Clock();
  const movement = new THREE.Vector3();
  const targetCamera = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();

  const updatePlayer = (delta) => {
    const forward =
      Number(keys.has("w") || keys.has("arrowup")) - Number(keys.has("s") || keys.has("arrowdown"));
    const right =
      Number(keys.has("d") || keys.has("arrowright")) -
      Number(keys.has("a") || keys.has("arrowleft"));
    const direction = getMovementVector(forward, right, cameraYaw);
    movement.set(direction.x, 0, direction.z);

    if (movement.lengthSq() > 0) {
      const step = PLAYER_TUNING.speed * delta;
      const candidate = {
        x: player.position.x + movement.x * step,
        z: player.position.z + movement.z * step
      };
      const insideIsland = clampToIsland(candidate);
      const resolved = resolveObstacleCollision(insideIsland, hub.obstacles);
      const bounded = clampToIsland(resolved);
      player.position.x = bounded.x;
      player.position.z = bounded.z;
      player.rotation.y = Math.atan2(movement.x, -movement.z);
    }

    const nearest = findNearestPortal(player.position, hub.portals);
    updateFocus(nearest?.portal ?? null);

    const cameraDistance = CAMERA_CONFIG.distance * Math.cos(cameraPitch);
    targetCamera.set(
      player.position.x - Math.sin(cameraYaw) * cameraDistance,
      player.position.y + CAMERA_CONFIG.height + Math.sin(cameraPitch) * 2.2,
      player.position.z + Math.cos(cameraYaw) * cameraDistance
    );
    camera.position.lerp(targetCamera, 1 - Math.exp(-delta * 7));
    lookTarget.set(player.position.x, player.position.y + 1.05, player.position.z);
    camera.lookAt(lookTarget);
  };

  const renderFrame = (time) => {
    if (disposed) return;
    const delta = Math.min(clock.getDelta(), 0.05);
    updatePlayer(delta);
    hub.crystal.rotation.y += delta * 0.48;
    hub.crystal.rotation.x = Math.sin(time * 0.00035) * 0.08;
    hub.crystalRing.rotation.z += delta * 0.25;

    for (const portal of hub.portals) {
      const active = portal.id === nearestPortalId;
      portal.object.userData.ring.rotation.z += delta * (active ? 0.55 : 0.18);
      portal.object.userData.ringMaterial.emissiveIntensity = active ? 2.2 : 1.25;
      portal.object.userData.innerMaterial.opacity = active ? 0.34 : 0.19;
      portal.object.scale.setScalar(active ? 1.045 : 1);
    }

    renderer.render(scene, camera);
    frameId = window.requestAnimationFrame(renderFrame);
  };
  frameId = window.requestAnimationFrame(renderFrame);
  updateStatus("Explore the island · WASD to move · drag or click to look around.");

  return {
    scene,
    camera,
    renderer,
    player,
    portals: hub.portals,
    dispose() {
      if (disposed) return;
      disposed = true;
      window.cancelAnimationFrame(frameId);
      clock.stop();
      resizeObserver.disconnect();
      clearKeys();
      renderer.domElement.removeEventListener("click", requestPointerLock);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("keydown", onKeyDown);
      renderer.domElement.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("pointerlockchange", onPointerLockChange);
      if (document.pointerLockElement === renderer.domElement) document.exitPointerLock?.();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => {
            material.map?.dispose?.();
            material.dispose();
          });
        } else {
          object.material?.map?.dispose?.();
          object.material?.dispose?.();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
