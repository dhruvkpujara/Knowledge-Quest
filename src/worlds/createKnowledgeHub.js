import * as THREE from "three";
import { createPortal } from "../portals/createPortal.js";

const PORTAL_LAYOUT = [
  { id: "mathematics", label: "Mathematics", color: "#55b7ff", position: { x: -7.2, z: -5.1 } },
  { id: "science", label: "Science", color: "#50e0b0", position: { x: 7.2, z: -5.1 } },
  { id: "reasoning", label: "Logical Reasoning", color: "#c49aff", position: { x: -7.2, z: 5.1 } },
  { id: "coding", label: "Coding", color: "#ffc36e", position: { x: 7.2, z: 5.1 } }
];

function addPath(group, start, end, material) {
  const steps = 7;
  for (let index = 1; index <= steps; index += 1) {
    const amount = index / (steps + 1);
    const x = THREE.MathUtils.lerp(start.x, end.x, amount);
    const z = THREE.MathUtils.lerp(start.z, end.z, amount);
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.64, 0.72, 0.16, 6),
      material
    );
    stone.position.set(x, 0.9, z);
    stone.rotation.y = (index % 2) * 0.24;
    stone.receiveShadow = true;
    stone.castShadow = true;
    group.add(stone);
  }
}

function addTree(group, x, z, scale = 1) {
  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x76513b, roughness: 0.95 });
  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x3e8060, roughness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.1, 7), trunkMaterial);
  trunk.position.set(x, 1.38 * scale, z);
  trunk.scale.setScalar(scale);
  trunk.castShadow = true;
  group.add(trunk);

  const foliage = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.1, 7), leafMaterial);
  foliage.position.set(x, 2.55 * scale, z);
  foliage.scale.setScalar(scale);
  foliage.castShadow = true;
  group.add(foliage);
}

export function createKnowledgeHub() {
  const group = new THREE.Group();
  group.name = "KnowledgeHubIsland";
  const grassMaterial = new THREE.MeshStandardMaterial({ color: 0x628c68, roughness: 0.96 });
  const earthMaterial = new THREE.MeshStandardMaterial({ color: 0x705b50, roughness: 0.98 });
  const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x667681, roughness: 0.9 });
  const pathMaterial = new THREE.MeshStandardMaterial({ color: 0xb5b4a2, roughness: 0.88 });
  const obstacles = [];

  const islandBody = new THREE.Mesh(
    new THREE.CylinderGeometry(12.3, 8.5, 4.1, 64, 1, false),
    earthMaterial
  );
  islandBody.position.y = -1.55;
  islandBody.castShadow = true;
  islandBody.receiveShadow = true;
  group.add(islandBody);

  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(12.45, 12.3, 0.42, 64),
    grassMaterial
  );
  top.position.y = 0.72;
  top.receiveShadow = true;
  top.castShadow = true;
  group.add(top);

  const underside = new THREE.Mesh(
    new THREE.ConeGeometry(8.55, 3.6, 48, 1, true),
    rockMaterial
  );
  underside.position.y = -4.05;
  underside.rotation.y = 0.08;
  underside.castShadow = true;
  group.add(underside);

  const rockPositions = [
    [-8.4, -2.8, -5.1, 1.1], [7.7, -3.1, -6.2, 1.3],
    [-6.4, -3.7, 6.4, 1.25], [6.6, -2.9, 6.1, 0.9],
    [-1.2, -4.2, -8.1, 0.8], [2.5, -3.6, 7.8, 1.05],
    [-9.5, -3.6, 1.8, 0.75], [9.2, -3.5, -1.5, 0.85]
  ];
  for (const [x, y, z, scale] of rockPositions) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), rockMaterial);
    rock.position.set(x, y, z);
    rock.scale.set(scale * 1.25, scale, scale);
    rock.rotation.set(0.3, x * 0.1, z * 0.08);
    rock.castShadow = true;
    group.add(rock);
  }

  const pathEnds = PORTAL_LAYOUT.map((portal) => portal.position);
  for (const end of pathEnds) addPath(group, { x: 0, z: 0 }, end, pathMaterial);

  const centralPlaza = new THREE.Mesh(
    new THREE.CylinderGeometry(2.45, 2.7, 0.26, 32),
    new THREE.MeshStandardMaterial({ color: 0x91a9ad, metalness: 0.18, roughness: 0.56 })
  );
  centralPlaza.position.y = 0.99;
  centralPlaza.receiveShadow = true;
  centralPlaza.castShadow = true;
  group.add(centralPlaza);

  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.92, 1),
    new THREE.MeshStandardMaterial({
      color: 0x9ce9f0,
      emissive: 0x2e9eaa,
      emissiveIntensity: 0.85,
      metalness: 0.25,
      roughness: 0.22
    })
  );
  crystal.position.set(0, 2.1, 0);
  crystal.castShadow = true;
  group.add(crystal);

  const crystalRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.32, 0.045, 8, 64),
    new THREE.MeshStandardMaterial({ color: 0x8be5ec, emissive: 0x267d87, emissiveIntensity: 0.8 })
  );
  crystalRing.position.y = 1.95;
  crystalRing.rotation.x = Math.PI / 2.5;
  group.add(crystalRing);

  const treePositions = [
    [-10.2, -7.4, 0.85], [-10.3, 7.1, 0.9], [10.3, 7.1, 0.85],
    [10.4, -7.2, 0.92], [-4.5, -10.3, 0.72], [4.5, 10.1, 0.75]
  ];
  for (const [x, z, scale] of treePositions) {
    addTree(group, x, z, scale);
    obstacles.push({ x, z, radius: 0.62 * scale });
  }

  const portals = PORTAL_LAYOUT.map((data) => {
    const portal = createPortal(data);
    group.add(portal);
    return {
      ...data,
      position: new THREE.Vector3(data.position.x, 0.92, data.position.z),
      object: portal
    };
  });

  return { group, portals, obstacles, crystal, crystalRing };
}
