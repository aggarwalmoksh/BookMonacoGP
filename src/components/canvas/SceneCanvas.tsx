"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { MonacoWorld } from "./MonacoWorld";

export function SceneCanvas() {
  return (
    <div className="absolute inset-0 bg-[#b9d4e7]">
      <Canvas
        aria-label="Procedural daytime 3D overview of Monaco, Port Hercule, and the surrounding hillside"
        camera={{ position: [860, 820, 1_150], fov: 42, near: 1, far: 4_000 }}
        dpr={[1, 1.4]}
        fallback={
          <div className="absolute inset-0 grid place-items-center bg-[#b9d4e7] px-8 text-center text-sm text-slate-900" role="status">
            This device cannot display the 3D overview. The Monaco ticket experience remains available as text.
          </div>
        }
        frameloop="demand"
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        role="img"
        shadows
      >
        <color attach="background" args={["#b9d4e7"]} />
        <fogExp2 attach="fog" args={["#b9d4e7", 0.00026]} />
        <ambientLight color="#fff8ea" intensity={0.48} />
        <hemisphereLight args={["#d8ebfb", "#6d8067", 1.25]} position={[0, 900, 0]} />
        <directionalLight
          castShadow
          color="#fff0d1"
          intensity={2.1}
          position={[-720, 1_250, -850]}
          shadow-bias={-0.00015}
          shadow-camera-far={3_200}
          shadow-camera-left={-1_000}
          shadow-camera-bottom={-750}
          shadow-camera-right={1_000}
          shadow-camera-top={750}
          shadow-mapSize-height={1_024}
          shadow-mapSize-width={1_024}
        />
        <Suspense fallback={null}>
          <MonacoWorld />
        </Suspense>
      </Canvas>
    </div>
  );
}
