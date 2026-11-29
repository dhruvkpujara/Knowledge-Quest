import { describe, expect, it } from "vitest";
import {
  clampToIsland,
  findNearestPortal,
  getMovementVector,
  resolveObstacleCollision
} from "./playerMath.js";

describe("third-person movement math", () => {
  it("moves forward along the camera direction", () => {
    expect(getMovementVector(1, 0, 0)).toEqual({ x: 0, z: -1 });
  });

  it("maps A and D to left and right at the default camera angle", () => {
    expect(getMovementVector(0, -1, 0)).toEqual({ x: -1, z: 0 });
    expect(getMovementVector(0, 1, 0)).toEqual({ x: 1, z: 0 });
  });

  it("normalises diagonal movement so it is not faster", () => {
    const movement = getMovementVector(1, 1, 0);
    expect(Math.hypot(movement.x, movement.z)).toBeCloseTo(1);
  });

  it("keeps the player inside the island boundary", () => {
    const result = clampToIsland({ x: 20, z: 0 }, 12);
    expect(result.x).toBeCloseTo(12);
    expect(result.z).toBe(0);
  });

  it("pushes the player out of an obstacle", () => {
    const result = resolveObstacleCollision(
      { x: 0, z: 0 },
      [{ x: 0, z: 0, radius: 1 }],
      0.5
    );
    expect(Math.hypot(result.x, result.z)).toBeCloseTo(1.5);
  });

  it("finds the closest portal only within interaction range", () => {
    const portals = [
      { id: "math", position: { x: 2, z: 0 } },
      { id: "science", position: { x: 5, z: 0 } }
    ];
    expect(findNearestPortal({ x: 0, z: 0 }, portals)?.portal.id).toBe("math");
    expect(findNearestPortal({ x: 0, z: 0 }, portals, 1)).toBeNull();
  });
});
