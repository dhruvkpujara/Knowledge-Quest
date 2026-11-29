import * as THREE from "three";

function makeLabelTexture(label, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "rgba(9, 20, 37, 0.82)";
  context.strokeStyle = color;
  context.lineWidth = 5;
  context.beginPath();
  context.roundRect(8, 8, 496, 112, 24);
  context.fill();
  context.stroke();
  context.fillStyle = "#f4f8ff";
  context.font = "700 38px Inter, Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label.toUpperCase(), 256, 65, 450);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createPortal(portalData) {
  const group = new THREE.Group();
  group.name = `Portal-${portalData.id}`;
  group.position.set(portalData.position.x, 0.92, portalData.position.z);
  group.rotation.y = Math.atan2(-portalData.position.x, -portalData.position.z);

  const color = new THREE.Color(portalData.color);
  const ringMaterial = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 1.35,
    metalness: 0.48,
    roughness: 0.28
  });
  const innerMaterial = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0x53677c,
    roughness: 0.75
  });

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.58, 0.28, 32),
    stoneMaterial
  );
  base.position.y = -0.72;
  base.receiveShadow = true;
  base.castShadow = true;
  group.add(base);

  const inner = new THREE.Mesh(new THREE.CircleGeometry(1.12, 48), innerMaterial);
  inner.position.z = -0.035;
  inner.name = "PortalEnergySurface";
  group.add(inner);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.16, 12, 64), ringMaterial);
  ring.name = "PortalRing";
  ring.castShadow = true;
  group.add(ring);

  const labelTexture = makeLabelTexture(portalData.label, portalData.color);
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 0.78),
    new THREE.MeshBasicMaterial({ map: labelTexture, transparent: true, depthWrite: false })
  );
  label.position.set(0, 2.35, 0);
  group.add(label);

  const pillarGeometry = new THREE.CylinderGeometry(0.13, 0.18, 2.2, 8);
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(pillarGeometry, stoneMaterial);
    pillar.position.set(side * 1.48, 0.32, 0);
    pillar.castShadow = true;
    group.add(pillar);
  }

  group.userData.portalData = portalData;
  group.userData.ring = ring;
  group.userData.inner = inner;
  group.userData.ringMaterial = ringMaterial;
  group.userData.innerMaterial = innerMaterial;

  return group;
}
