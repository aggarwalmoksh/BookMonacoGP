"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(
  () => import("./SceneCanvas").then((module) => module.SceneCanvas),
  {
    ssr: false,
    loading: () => <div aria-hidden="true" className="absolute inset-0 bg-[#b9d4e7]" />,
  },
);

export function SceneCanvasLoader() {
  return <SceneCanvas />;
}
