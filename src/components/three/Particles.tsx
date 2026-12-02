"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneStore, range, easeInOut } from "@/lib/sceneStore";
import { createGlowTexture } from "./textures";

type Props = { count: number };

/**
 * Floating green particles in a loose spherical shell.
 * On scroll they are pulled toward the centre, streaming into the core.
 */
export function Particles({ count }: Props) {
  const points = useRef<THREE.Points>(null);
  const sprite = useMemo(() => createGlowTexture(64), []);
  useEffect(() => () => sprite.dispose(), [sprite]);

  const { base, positions, colors, speeds } = useMemo(() => {
    const base = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const lime = new THREE.Color("#C6F36A");
    const green = new THREE.Color("#65D98A");
    const dim = new THREE.Color("#2f5a3d");
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Random direction, radius biased outward
      const u = Math.random() * 2 - 1;
      const theta = Math.random() * Math.PI * 2;
      const r = 2.6 + Math.pow(Math.random(), 0.7) * 6;
      const s = Math.sqrt(1 - u * u);
      base[i * 3] = r * s * Math.cos(theta);
      base[i * 3 + 1] = r * u * 0.75;
      base[i * 3 + 2] = r * s * Math.sin(theta);

      const pick = Math.random();
      c.copy(pick < 0.2 ? lime : pick < 0.6 ? green : dim);
      colors.set([c.r, c.g, c.b], i * 3);
      speeds[i] = 0.6 + Math.random() * 0.8;
    }
    positions.set(base);
    return { base, positions, colors, speeds };
  }, [count]);

  useFrame((state, delta) => {
    if (!points.current) return;
    const p = sceneStore.progress;
    const motion = sceneStore.reducedMotion ? 0 : 1;
    const t = state.clock.elapsedTime * motion;
    const pull = easeInOut(range(p, 0.1, 0.9));

    const attr = points.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      // Each particle gets pulled at its own rate so the stream feels organic
      const k = 1 - Math.min(1, pull * speeds[i]) * 0.94;
      const bob = Math.sin(t * 0.6 + i) * 0.05;
      arr[ix] = base[ix] * k;
      arr[ix + 1] = base[ix + 1] * k + bob;
      arr[ix + 2] = base[ix + 2] * k;
    }
    attr.needsUpdate = true;

    points.current.rotation.y += Math.min(delta, 0.05) * (0.03 + pull * 0.4) * motion;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.05}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}
