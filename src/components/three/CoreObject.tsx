"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneStore, range, easeInOut } from "@/lib/sceneStore";
import { createGlowTexture } from "./textures";

const LIME = new THREE.Color("#C6F36A");
const GREEN = new THREE.Color("#65D98A");

type Props = { isMobile: boolean };

/**
 * The hero object: a faceted dark-metal orb wrapped in a wireframe cage
 * and two orbit rings, with a lime core inside.
 *
 * As the user scrolls (sceneStore.progress 0 → 1) the shell opens up and
 * fades, the cage and rings expand into a portal, and the core swells
 * into a glowing gateway the camera flies into.
 */
export function CoreObject({ isMobile }: Props) {
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const shellMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const cage = useRef<THREE.LineSegments>(null);
  const cageMat = useRef<THREE.LineBasicMaterial>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Sprite>(null);
  const coreMat = useRef<THREE.SpriteMaterial>(null);
  const halo = useRef<THREE.Sprite>(null);
  const haloMat = useRef<THREE.SpriteMaterial>(null);

  const glow = useMemo(() => createGlowTexture(256), []);
  useEffect(() => () => glow.dispose(), [glow]);

  // Edges of an icosahedron give a crisp geometric cage at very low cost
  const cageGeometry = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1)),
    [],
  );
  useEffect(() => () => cageGeometry.dispose(), [cageGeometry]);

  // Base placement: slightly right on desktop, centred & higher on mobile
  const baseX = isMobile ? 0 : 1.75;
  const baseY = isMobile ? 1.55 : 0;
  const baseScale = isMobile ? 0.62 : 1;

  useFrame((state, delta) => {
    const p = sceneStore.progress;
    const motion = sceneStore.reducedMotion ? 0 : 1;
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);

    // Scroll phases
    const centre = easeInOut(range(p, 0.0, 0.45)); // drift to centre
    const open = easeInOut(range(p, 0.2, 0.7)); // shell opens / fades
    const portal = easeInOut(range(p, 0.45, 0.95)); // core becomes a portal

    if (root.current) {
      // Move toward the centre of the screen as the user scrolls
      root.current.position.x = THREE.MathUtils.lerp(baseX, 0, centre);
      root.current.position.y =
        THREE.MathUtils.lerp(baseY, 0, centre) + Math.sin(t * 0.8) * 0.06 * motion * (1 - portal);
      root.current.scale.setScalar(baseScale * (1 + centre * 0.15));

      // Pointer influence — gentle tilt toward the cursor
      const { x, y } = sceneStore.pointer;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, x * 0.35 * motion, 3, d);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -y * 0.25 * motion, 3, d);
    }

    if (spin.current) {
      // Slow continuous rotation, accelerating slightly while scrolling
      spin.current.rotation.y += d * (0.12 + p * 0.5) * motion;
      spin.current.rotation.z += d * 0.03 * motion;
    }

    if (shell.current && shellMat.current) {
      shell.current.scale.setScalar(1 + open * 0.6);
      shellMat.current.opacity = 1 - open;
      // Stop writing depth once fading, so the core shows through
      shellMat.current.depthWrite = open < 0.05;
      shell.current.visible = shellMat.current.opacity > 0.01;
    }

    if (cage.current && cageMat.current) {
      cage.current.scale.setScalar(1 + open * 0.9 + portal * 1.4);
      cage.current.rotation.x -= d * 0.08 * motion;
      cageMat.current.opacity = 0.28 + open * 0.25 - portal * 0.45;
    }

    if (ringA.current && ringB.current) {
      const s = 1 + portal * 1.6;
      ringA.current.scale.setScalar(s);
      ringB.current.scale.setScalar(s * 1.08);
      ringA.current.rotation.z += d * 0.25 * motion;
      ringB.current.rotation.z -= d * 0.18 * motion;
      // Rings straighten to face the camera, framing the portal
      ringA.current.rotation.x = THREE.MathUtils.lerp(1.15, 0, portal);
      ringB.current.rotation.x = THREE.MathUtils.lerp(-0.9, 0, portal);
      ringB.current.rotation.y = THREE.MathUtils.lerp(0.6, 0, portal);
    }

    if (core.current && coreMat.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.04 * motion;
      core.current.scale.setScalar((1.3 + open * 0.9 + portal * 2.2) * pulse);
      coreMat.current.color.copy(GREEN).lerp(LIME, open);
      coreMat.current.opacity = 0.9 + open * 0.1;
    }

    if (halo.current && haloMat.current) {
      halo.current.scale.setScalar(4.2 + open * 1.4 + portal * 3);
      haloMat.current.opacity = 0.5 + open * 0.1 - portal * 0.35;
    }
  });

  return (
    <group ref={root}>
      <group ref={spin}>
        {/* Faceted dark-metal shell */}
        <mesh ref={shell} castShadow>
          <icosahedronGeometry args={[1.25, 2]} />
          <meshPhysicalMaterial
            ref={shellMat}
            color="#1b3424"
            metalness={1}
            roughness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.15}
            envMapIntensity={2.4}
            flatShading
            transparent
          />
        </mesh>

        {/* Wireframe cage */}
        <lineSegments ref={cage} geometry={cageGeometry}>
          <lineBasicMaterial ref={cageMat} color="#C6F36A" transparent opacity={0.28} depthWrite={false} />
        </lineSegments>
      </group>

      {/* Orbit rings */}
      <mesh ref={ringA}>
        <torusGeometry args={[2.05, 0.008, 8, 160]} />
        <meshBasicMaterial color="#C6F36A" toneMapped={false} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[2.3, 0.005, 8, 160]} />
        <meshBasicMaterial color="#65D98A" transparent opacity={0.7} toneMapped={false} />
      </mesh>

      {/* Glowing core + soft halo */}
      <sprite ref={core}>
        <spriteMaterial
          ref={coreMat}
          map={glow}
          color="#65D98A"
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
      <sprite ref={halo}>
        <spriteMaterial
          ref={haloMat}
          map={glow}
          color="#C6F36A"
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}
