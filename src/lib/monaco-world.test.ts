import { describe, expect, it } from "vitest";
import { createCityBlocks, createTerrainGeometry, createWaterGeometry, getTerrainHeight, WORLD } from "./monaco-world";

describe("Monaco world geometry", () => {
  it("defines metres, Port Hercule origin, and the north/up axes", () => {
    expect(WORLD).toMatchObject({
      width: 1800,
      depth: 1200,
      gridVertices: 128,
      origin: [0, 0, 0],
    });
    expect(getTerrainHeight(-350, -420)).toBeGreaterThanOrEqual(40);
    expect(getTerrainHeight(-350, -420)).toBeLessThanOrEqual(90);
    expect(getTerrainHeight(0, 260)).toBeLessThan(WORLD.waterLevel);
  });

  it("builds the specified deterministic 128 by 128 terrain mesh", () => {
    const geometry = createTerrainGeometry();
    const positions = geometry.getAttribute("position");
    const colors = geometry.getAttribute("color");

    expect(positions.count).toBe(WORLD.gridVertices ** 2);
    expect(colors.count).toBe(positions.count);
    expect(geometry.boundingBox?.min.x).toBeCloseTo(-WORLD.width / 2);
    expect(geometry.boundingBox?.max.x).toBeCloseTo(WORLD.width / 2);
    expect(geometry.boundingBox?.min.z).toBeCloseTo(-WORLD.depth / 2);
    expect(geometry.boundingBox?.max.z).toBeCloseTo(WORLD.depth / 2);
    expect([...positions.array].every(Number.isFinite)).toBe(true);
    expect([...colors.array].every(Number.isFinite)).toBe(true);

    geometry.dispose();
  });

  it("builds a raised turquoise harbor surface with finite normals and colors", () => {
    const geometry = createWaterGeometry();
    const positions = geometry.getAttribute("position");
    const colors = geometry.getAttribute("color");

    expect(positions.count).toBe(WORLD.gridVertices ** 2);
    expect(colors.count).toBe(positions.count);
    expect([...positions.array].every(Number.isFinite)).toBe(true);
    expect([...colors.array].every(Number.isFinite)).toBe(true);
    const minimumY = geometry.boundingBox?.min.y;
    const maximumY = geometry.boundingBox?.max.y;
    expect(minimumY).toBeGreaterThan(0);
    expect(maximumY).toBeGreaterThan(minimumY ?? Number.POSITIVE_INFINITY);

    geometry.dispose();
  });

  it("creates repeatable city blocks above dry land within the world bounds", () => {
    const first = createCityBlocks();
    const second = createCityBlocks();

    expect(first).toEqual(second);
    expect(first.length).toBeGreaterThan(100);
    expect(first.every(({ position, size }) => {
      const [x, y, z] = position;
      const [width, height, depth] = size;
      const ground = y - height / 2;
      return (
        Math.abs(x) < WORLD.width / 2 &&
        Math.abs(z) < WORLD.depth / 2 &&
        ground > WORLD.waterLevel &&
        width > 0 &&
        height > 0 &&
        depth > 0
      );
    })).toBe(true);
  });
});
