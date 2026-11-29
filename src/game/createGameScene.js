import * as THREE from "three";

export function createGameScene(container) {
  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#9bb9ce");
  scene.fog = new THREE.Fog("#9bb9ce", 24, 75);

  const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 120);
  camera.position.set(9, 8, 12);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xe4f3ff, 0x52616a, 2.1));
  const sunlight = new THREE.DirectionalLight(0xfff1d2, 2.4);
  sunlight.position.set(8, 14, 7);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1024, 1024);
  scene.add(sunlight);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({ color: 0x718c79, roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.12;
  ground.receiveShadow = true;
  scene.add(ground);

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(4.8, 5.4, 0.7, 8),
    new THREE.MeshStandardMaterial({ color: 0x8b9da1, roughness: 0.82 })
  );
  platform.position.y = 0.25;
  platform.castShadow = true;
  platform.receiveShadow = true;
  scene.add(platform);

  const onResize = () => {
    const nextWidth = Math.max(container.clientWidth, 1);
    const nextHeight = Math.max(container.clientHeight, 1);
    camera.aspect = nextWidth / nextHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(nextWidth, nextHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  };

  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(container);

  let frameId = 0;
  let disposed = false;
  const renderFrame = () => {
    if (disposed) return;
    renderer.render(scene, camera);
    frameId = window.requestAnimationFrame(renderFrame);
  };
  renderFrame();

  return {
    scene,
    camera,
    renderer,
    dispose() {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      renderer.domElement.remove();
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material?.dispose?.();
        }
      });
    }
  };
}
