"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  createCityBlocks,
  createTerrainGeometry,
  createWaterGeometry,
  getTerrainHeight,
  type CityBlock,
} from "@/lib/monaco-world";

function WaterSurface() {
  const geometry = useMemo(() => createWaterGeometry(), []);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshPhysicalMaterial
        clearcoat={0.34}
        clearcoatRoughness={0.36}
        metalness={0.12}
        roughness={0.3}
        vertexColors
      />
    </mesh>
  );
}

function Terrain() {
  const geometry = useMemo(() => createTerrainGeometry(), []);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial roughness={0.94} vertexColors />
    </mesh>
  );
}

function CityBlocks() {
  const blocks = useMemo(() => createCityBlocks(), []);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.92 }), []);
  const transform = useMemo(() => new THREE.Object3D(), []);
  const instanceColor = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

    blocks.forEach((block: CityBlock, index) => {
      transform.position.set(...block.position);
      transform.scale.set(...block.size);
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
      instanceColor.setHex(block.color);
      mesh.setColorAt(index, instanceColor);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [blocks, instanceColor, transform]);

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, blocks.length]} castShadow />
  );
}

function Harbor() {
  const piers = [-245, -145, -45, 55, 155, 255];

  return (
    <group>
      <mesh position={[0, 3.5, -55]} castShadow receiveShadow>
        <boxGeometry args={[760, 5, 42]} />
        <meshStandardMaterial color="#d1c3a8" roughness={0.9} />
      </mesh>
      <mesh position={[-350, 2.8, 195]} castShadow receiveShadow>
        <boxGeometry args={[28, 5, 480]} />
        <meshStandardMaterial color="#c9b99a" roughness={0.92} />
      </mesh>
      <mesh position={[350, 2.8, 195]} castShadow receiveShadow>
        <boxGeometry args={[28, 5, 480]} />
        <meshStandardMaterial color="#c9b99a" roughness={0.92} />
      </mesh>
      {piers.map((x) => (
        <mesh key={x} position={[x, 2.6, 155]} castShadow receiveShadow>
          <boxGeometry args={[12, 3.6, 330]} />
          <meshStandardMaterial color="#ded2bb" roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}

function CasinoLandmark() {
  const x = -125;
  const z = -320;
  const ground = getTerrainHeight(x, z);

  return (
    <group position={[x, ground, z]}>
      <mesh position={[0, 13, 0]} castShadow receiveShadow>
        <boxGeometry args={[92, 26, 58]} />
        <meshStandardMaterial color="#efe5d2" roughness={0.82} />
      </mesh>
      <mesh position={[0, 29, 0]} castShadow>
        <boxGeometry args={[58, 8, 42]} />
        <meshStandardMaterial color="#d7c7aa" roughness={0.84} />
      </mesh>
      <mesh position={[0, 39, 0]} castShadow>
        <cylinderGeometry args={[10, 12, 12, 16]} />
        <meshStandardMaterial color="#eadcc3" roughness={0.8} />
      </mesh>
      <mesh position={[0, 47, 0]} castShadow>
        <sphereGeometry args={[12, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c5ad82" roughness={0.74} />
      </mesh>
      {[-31, -19, 19, 31].map((columnX) => (
        <mesh key={columnX} position={[columnX, 13, 30]} castShadow>
          <cylinderGeometry args={[1.7, 2.1, 23, 8]} />
          <meshStandardMaterial color="#c2b094" roughness={0.84} />
        </mesh>
      ))}
    </group>
  );
}

function HotelDeParisLandmark() {
  const x = 110;
  const z = -325;
  const ground = getTerrainHeight(x, z);

  return (
    <group position={[x, ground, z]}>
      <mesh position={[0, 12, 0]} castShadow receiveShadow>
        <boxGeometry args={[74, 24, 50]} />
        <meshStandardMaterial color="#e5d9c4" roughness={0.86} />
      </mesh>
      <mesh position={[0, 29, -3]} castShadow>
        <boxGeometry args={[38, 16, 32]} />
        <meshStandardMaterial color="#f0e5d1" roughness={0.82} />
      </mesh>
      <mesh position={[0, 49, -4]} castShadow>
        <boxGeometry args={[23, 26, 22]} />
        <meshStandardMaterial color="#d9c7a9" roughness={0.82} />
      </mesh>
      <mesh position={[0, 64, -4]} castShadow>
        <cylinderGeometry args={[8, 11, 7, 12]} />
        <meshStandardMaterial color="#c1aa81" roughness={0.78} />
      </mesh>
    </group>
  );
}

function FairmontLandmark() {
  const x = 555;
  const z = -90;
  const ground = getTerrainHeight(x, z);

  return (
    <group position={[x, ground, z]}>
      <mesh position={[0, 13, 0]} castShadow receiveShadow>
        <boxGeometry args={[112, 26, 54]} />
        <meshStandardMaterial color="#d8d0bd" roughness={0.9} />
      </mesh>
      <mesh position={[-22, 30, 0]} castShadow>
        <boxGeometry args={[48, 10, 50]} />
        <meshStandardMaterial color="#e4dac6" roughness={0.86} />
      </mesh>
      <mesh position={[25, 34, -2]} castShadow>
        <boxGeometry args={[48, 18, 52]} />
        <meshStandardMaterial color="#c8c0b1" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function MonacoWorld() {
  return (
    <group>
      <WaterSurface />
      <Terrain />
      <Harbor />
      <CityBlocks />
      <CasinoLandmark />
      <HotelDeParisLandmark />
      <FairmontLandmark />
    </group>
  );
}
