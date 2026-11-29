export const PLAYER_TUNING = Object.freeze({
  speed: 5.2,
  islandRadius: 12.35,
  collisionRadius: 0.42,
  portalInteractionRadius: 2.8
});

export function getMovementVector(forwardInput, rightInput, cameraYaw) {
  const forwardX = Math.sin(cameraYaw);
  const forwardZ = -Math.cos(cameraYaw);
  const rightX = Math.cos(cameraYaw);
  const rightZ = Math.sin(cameraYaw);

  let x = forwardX * forwardInput + rightX * rightInput;
  let z = forwardZ * forwardInput + rightZ * rightInput;
  const length = Math.hypot(x, z);

  if (length > 1) {
    x /= length;
    z /= length;
  }

  if (Object.is(x, -0)) x = 0;
  if (Object.is(z, -0)) z = 0;

  return { x, z };
}

export function clampToIsland(position, radius = PLAYER_TUNING.islandRadius) {
  const distance = Math.hypot(position.x, position.z);
  if (distance <= radius || distance === 0) {
    return { x: position.x, z: position.z };
  }

  const scale = radius / distance;
  return { x: position.x * scale, z: position.z * scale };
}

export function resolveObstacleCollision(
  position,
  obstacles,
  playerRadius = PLAYER_TUNING.collisionRadius
) {
  let x = position.x;
  let z = position.z;

  for (const obstacle of obstacles) {
    const dx = x - obstacle.x;
    const dz = z - obstacle.z;
    const minimumDistance = playerRadius + obstacle.radius;
    const distance = Math.hypot(dx, dz);

    if (distance < minimumDistance) {
      if (distance === 0) {
        x += minimumDistance;
      } else {
        const scale = minimumDistance / distance;
        x = obstacle.x + dx * scale;
        z = obstacle.z + dz * scale;
      }
    }
  }

  return { x, z };
}

export function findNearestPortal(
  position,
  portals,
  maxDistance = PLAYER_TUNING.portalInteractionRadius
) {
  let nearest = null;
  let nearestDistance = maxDistance;

  for (const portal of portals) {
    const dx = position.x - portal.position.x;
    const dz = position.z - portal.position.z;
    const distance = Math.hypot(dx, dz);

    if (distance <= nearestDistance) {
      nearest = portal;
      nearestDistance = distance;
    }
  }

  return nearest ? { portal: nearest, distance: nearestDistance } : null;
}
