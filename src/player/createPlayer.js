import * as THREE from "three";

export function createPlayer() {
  const player = new THREE.Group();
  player.name = "KnowledgeQuestPlayer";

  const suitMaterial = new THREE.MeshStandardMaterial({
    color: 0x263e66,
    roughness: 0.48,
    metalness: 0.12
  });
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0x58d8d0,
    emissive: 0x123c3a,
    emissiveIntensity: 0.65,
    roughness: 0.35
  });
  const skinMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9a77f,
    roughness: 0.78
  });
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x182235,
    roughness: 0.8
  });

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.34, 0.78, 5, 10),
    suitMaterial
  );
  body.position.y = 1.05;
  body.castShadow = true;
  body.name = "PlayerBody";
  player.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 16, 12),
    skinMaterial
  );
  head.position.y = 1.86;
  head.castShadow = true;
  player.add(head);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.1, 0.12),
    accentMaterial
  );
  visor.position.set(0, 1.9, -0.235);
  player.add(visor);

  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.5, 0.22),
    darkMaterial
  );
  backpack.position.set(0, 1.12, 0.34);
  backpack.castShadow = true;
  player.add(backpack);

  const legGeometry = new THREE.CapsuleGeometry(0.13, 0.42, 4, 8);
  const footGeometry = new THREE.BoxGeometry(0.25, 0.14, 0.42);
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(legGeometry, darkMaterial);
    leg.position.set(side * 0.17, 0.35, 0.02);
    leg.castShadow = true;
    player.add(leg);

    const foot = new THREE.Mesh(footGeometry, darkMaterial);
    foot.position.set(side * 0.17, 0.1, -0.06);
    foot.castShadow = true;
    player.add(foot);
  }

  const armGeometry = new THREE.CapsuleGeometry(0.105, 0.52, 4, 8);
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(armGeometry, suitMaterial);
    arm.position.set(side * 0.43, 1.08, 0.01);
    arm.rotation.z = side * -0.12;
    arm.castShadow = true;
    player.add(arm);
  }

  const shoulder = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 10, 8),
    accentMaterial
  );
  shoulder.position.set(-0.38, 1.34, 0);
  player.add(shoulder);

  player.position.set(0, 0.9, 0);
  player.userData.materials = [suitMaterial, accentMaterial, skinMaterial, darkMaterial];

  return player;
}
