"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sceneStore, range, easeInOut } from "@/lib/sceneStore";

const target = new THREE.Vector3();

/**
 * Scroll-driven camera: starts wide, pushes in toward the core and
 * finally flies through it. Adds a little pointer parallax on top.
 */
export function CameraRig({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();
  const startZ = isMobile ? 8.2 : 6.8;

  useFrame((_, delta) => {
    const p = sceneStore.progress;
    const motion = sceneStore.reducedMotion ? 0 : 1;
    const d = Math.min(delta, 0.05);

    const approach = easeInOut(range(p, 0.05, 0.75));
    const through = easeInOut(range(p, 0.75, 1));

    // Dolly in, then pass through the core (z goes slightly past 0)
    const z = THREE.MathUtils.lerp(startZ, 2.4, approach) - through * 2.9;
    const { x, y } = sceneStore.pointer;
    const px = x * 0.35 * motion * (1 - approach);
    const py = y * 0.25 * motion * (1 - approach);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, px, 2.5, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, py, 2.5, d);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 6, d);

    target.set(0, 0, 0);
    camera.lookAt(target);
  });

  return null;
}
