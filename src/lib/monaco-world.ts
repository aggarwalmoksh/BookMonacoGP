import * as THREE from "three";

export const WORLD = {
  width: 1_800,
  depth: 1_200,
  gridVertices: 128,
  waterLevel: 0.8,
  origin: [0, 0, 0] as const,
} as const;

export type CityBlock = {
  position: [number, number, number];
  size: [number, number, number];
  color: number;
};

const BUILDING_LIMIT = 260;
const LANDMARK_ANCHORS = [
  [-125, -320],
  [110, -320],
  [555, -90],
] as const;

const BUILDING_ZONES = [
  { minX: -820, maxX: -500, minZ: -220, maxZ: 120 },
  { minX: -500, maxX: 300, minZ: -560, maxZ: -100 },
  { minX: 300, maxX: 800, minZ: -500, maxZ: -100 },
] as const;

const BUILDING_COLORS = [0xe5dccb, 0xd4c6ac, 0xbac3c1, 0xf0e8d7] as const;

function gaussian(x: number, z: number, centerX: number, centerZ: number, spreadX: number, spreadZ: number) {
  const dx = (x - centerX) / spreadX;
  const dz = (z - centerZ) / spreadZ;
  return Math.exp(-(dx * dx + dz * dz));
}

function smoothStep(value: number) {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

export function getTerrainHeight(x: number, z: number) {
  const northwestRidge = 68 * gaussian(x, z, -350, -420, 390, 270);
  const northernRidge = 34 * gaussian(x, z, 180, -590, 560, 250);
  const westernRise = 24 * gaussian(x, z, -790, -80, 320, 420);
  const southernCoast = 46 * smoothStep((z - 10) / 480);
  const portBasin = 30 * gaussian(x, z, 20, 125, 320, 250);

  return 5 + northwestRidge + northernRidge + westernRise - southernCoast - portBasin;
}

function terrainColor(height: number, x: number, z: number) {
  let hex = 0x8da37d;

  if (height < WORLD.waterLevel) {
    hex = 0x597a77;
  } else if (height < 8) {
    hex = 0xcfc1a4;
  } else if (height > 48) {
    hex = 0xa99f88;
  } else if (z < -280 && x > -120) {
    hex = 0xbab29f;
  }

  const variation = 0.94 + 0.06 * (0.5 + 0.5 * Math.sin(x * 0.013 + z * 0.009));
  return new THREE.Color(hex).multiplyScalar(variation);
}

export function createWaterGeometry() {
  const segments = WORLD.gridVertices - 1;
  const geometry = new THREE.PlaneGeometry(WORLD.width, WORLD.depth, segments, segments);
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.getAttribute("position");
  const colors = new Float32Array(positions.count * 3);
  const deepColor = new THREE.Color(0x276d7c);
  const harborColor = new THREE.Color(0x4ab9ae);
  const color = new THREE.Color();

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const z = positions.getZ(index);
    const ripple = Math.sin(x * 0.018 + z * 0.009) * 0.16 + Math.cos(z * 0.022 - x * 0.006) * 0.12;
    const harbor = gaussian(x, z, 0, 115, 420, 390);
    const depthTint = THREE.MathUtils.clamp(0.2 + harbor * 0.72 + ripple * 0.08, 0, 1);

    positions.setY(index, WORLD.waterLevel + ripple);
    color.copy(deepColor).lerp(harborColor, depthTint);
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  positions.needsUpdate = true;
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

export function createTerrainGeometry() {
  const segments = WORLD.gridVertices - 1;
  const geometry = new THREE.PlaneGeometry(WORLD.width, WORLD.depth, segments, segments);
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.getAttribute("position");
  const colors = new Float32Array(positions.count * 3);
  const color = new THREE.Color();

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const z = positions.getZ(index);
    const height = getTerrainHeight(x, z);
    positions.setY(index, height);

    color.copy(terrainColor(height, x, z));
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  positions.needsUpdate = true;
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296;
  };
}

export function createCityBlocks() {
  const random = seededRandom(20_27);
  const blocks: CityBlock[] = [];

  for (let attempt = 0; attempt < 4_000 && blocks.length < BUILDING_LIMIT; attempt += 1) {
    const zone = BUILDING_ZONES[attempt % BUILDING_ZONES.length];
    if (!zone) continue;
    const x = zone.minX + random() * (zone.maxX - zone.minX);
    const z = zone.minZ + random() * (zone.maxZ - zone.minZ);
    const ground = getTerrainHeight(x, z);

    if (ground < 4 || ground > 52) continue;
    if (LANDMARK_ANCHORS.some(([anchorX, anchorZ]) => Math.hypot(x - anchorX, z - anchorZ) < 100)) continue;
    if (random() < 0.22) continue;

    const height = 10 + random() * 28;
    const width = 12 + random() * 19;
    const depth = 12 + random() * 20;

    const color = BUILDING_COLORS[Math.floor(random() * BUILDING_COLORS.length)] ?? 0xe5dccb;

    blocks.push({
      position: [x, ground + height / 2, z],
      size: [width, height, depth],
      color,
    });
  }

  return blocks;
}
