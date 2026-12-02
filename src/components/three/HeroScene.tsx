"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { CoreObject } from "./CoreObject";
import { Particles } from "./Particles";
import { CameraRig } from "./CameraRig";
import { loadStore } from "@/lib/loadStore";

/** Tells the loader the scene has drawn its first real frame. */
function FirstFrame() {
  const frames = useRef(0);
  useFrame(() => {
    // Wait a couple of frames so shaders are compiled and the env map is baked
    if (++frames.current === 3) loadStore.complete("scene");
  });
  return null;
}

type Props = {
  /** Pause rendering when the hero is off screen */
  active: boolean;
  isMobile: boolean;
};

/**
 * The full WebGL hero scene. Loaded lazily (client-only) from the Hero
 * section so Three.js never blocks the first paint of the page.
 */
export default function HeroScene({ active, isMobile }: Props) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 7], fov: 42, near: 0.05, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      aria-hidden
    >
      <fog attach="fog" args={["#07110B", 7, 18]} />

      {/* Atmospheric lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 5, 3]} intensity={1.4} color="#e9ffd0" />
      <pointLight position={[-4, -2, 2]} intensity={18} color="#65D98A" distance={12} />
      <pointLight position={[3, -3, -2]} intensity={12} color="#C6F36A" distance={10} />

      <Suspense fallback={null}>
        {/* Studio reflections built from light panels — no HDR download */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={3} color="#C6F36A" position={[3, 2, 4]} scale={[5, 1.5, 1]} />
          <Lightformer form="rect" intensity={2} color="#65D98A" position={[-4, -1, 3]} scale={[3, 4, 1]} />
          <Lightformer form="ring" intensity={1.6} color="#f1f5ee" position={[0, 5, 2]} scale={3} />
          <Lightformer form="rect" intensity={0.6} color="#1e4a2c" position={[0, -4, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        </Environment>

        <CoreObject isMobile={isMobile} />
        <Particles count={isMobile ? 650 : 1400} />
        <FirstFrame />
      </Suspense>

      <CameraRig isMobile={isMobile} />
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
