"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createGlowTexture } from "./textures";
import { sceneStore } from "@/lib/sceneStore";

/**
 * Ambient background for the sections after the hero, in the same visual
 * language: drifting green particles plus one slowly turning wireframe
 * shape per section that cross-fades as you move through the page.
 * Rendered in a single fixed canvas, and only while the hero is off screen.
 */

type ShapeKind = "icosa" | "knot" | "octa" | "rings" | "sphere";

type ShapeDef = { id: string; kind: ShapeKind; pos: [number, number, number]; scale: number; color: string };

const SHAPES: ShapeDef[] = [
  { id: "about", kind: "icosa", pos: [5.2, 0.4, -1], scale: 2.1, color: "#C6F36A" },
  { id: "skills", kind: "knot", pos: [-5.4, -0.6, -1.5], scale: 1.35, color: "#65D98A" },
  { id: "projects", kind: "octa", pos: [5.6, 1.6, -2], scale: 2.2, color: "#C6F36A" },
  { id: "experience", kind: "rings", pos: [-5.2, 0.2, -1.5], scale: 2, color: "#65D98A" },
  { id: "contact", kind: "sphere", pos: [4.8, -0.4, -2], scale: 2.3, color: "#C6F36A" },
];

function useShapeGeometry(kind: ShapeKind) {
  return useMemo(() => {
    switch (kind) {
      case "icosa":
        return new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1, 1));
      case "octa":
        return new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1, 0));
      case "knot":
        return new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(1, 0.28, 80, 8, 2, 3));
      case "sphere":
        return new THREE.WireframeGeometry(new THREE.SphereGeometry(1, 18, 12));
      case "rings":
      default: {
        // Three interlocking rings, merged into one line geometry
        const pts: number[] = [];
        for (let r = 0; r < 3; r++) {
          const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((r * Math.PI) / 3, (r * Math.PI) / 5, 0));
          const v = new THREE.Vector3();
          for (let i = 0; i < 96; i++) {
            const a0 = (i / 96) * Math.PI * 2;
            const a1 = ((i + 1) / 96) * Math.PI * 2;
            v.set(Math.cos(a0), Math.sin(a0), 0).applyMatrix4(m);
            pts.push(v.x, v.y, v.z);
            v.set(Math.cos(a1), Math.sin(a1), 0).applyMatrix4(m);
            pts.push(v.x, v.y, v.z);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
        return g;
      }
    }
  }, [kind]);
}

function SectionShape({
  def,
  activeRef,
  glow,
  isMobile,
}: {
  def: ShapeDef;
  activeRef: React.RefObject<string>;
  glow: THREE.Texture;
  isMobile: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const lineMat = useRef<THREE.LineBasicMaterial>(null);
  const glowMat = useRef<THREE.SpriteMaterial>(null);
  const amount = useRef(0); // 0 hidden → 1 fully shown
  const geometry = useShapeGeometry(def.kind);
  useEffect(() => () => geometry.dispose(), [geometry]);

  // On phones the shape sits higher/further back so it stays behind the text
  const pos: [number, number, number] = isMobile ? [def.pos[0] * 0.35, def.pos[1] + 2.6, def.pos[2] - 2] : def.pos;

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const motion = sceneStore.reducedMotion ? 0 : 1;
    const target = activeRef.current === def.id ? 1 : 0;
    amount.current = THREE.MathUtils.damp(amount.current, target, 2.2, d);
    const a = amount.current;
    if (!group.current || !spin.current || !lineMat.current || !glowMat.current) return;

    group.current.visible = a > 0.01;
    if (!group.current.visible) return;

    const t = state.clock.elapsedTime;
    lineMat.current.opacity = a * (isMobile ? 0.22 : 0.32);
    glowMat.current.opacity = a * 0.35;
    // Grow in from slightly smaller, float gently
    group.current.scale.setScalar(def.scale * (0.75 + a * 0.25));
    group.current.position.set(pos[0], pos[1] + Math.sin(t * 0.6) * 0.25 * motion, pos[2]);
    spin.current.rotation.x += d * 0.08 * motion;
    spin.current.rotation.y += d * 0.14 * motion;
  });

  return (
    <group ref={group} visible={false}>
      <group ref={spin}>
        <lineSegments geometry={geometry}>
          <lineBasicMaterial ref={lineMat} color={def.color} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </lineSegments>
      </group>
      <sprite scale={2.6}>
        <spriteMaterial
          ref={glowMat}
          map={glow}
          color={def.color}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}

const RANGE_Y = 18;

function DriftParticles({ count, sprite }: { count: number; sprite: THREE.Texture }) {
  const points = useRef<THREE.Points>(null);
  const { base, positions, colors, speed } = useMemo(() => {
    const base = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const palette = ["#C6F36A", "#65D98A", "#2f5a3d", "#65D98A"].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      base[i * 3] = (Math.random() - 0.5) * 26;
      base[i * 3 + 1] = (Math.random() - 0.5) * RANGE_Y;
      base[i * 3 + 2] = -8 + Math.random() * 9;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors.set([c.r, c.g, c.b], i * 3);
      speed[i] = 0.12 + Math.random() * 0.3;
    }
    positions.set(base);
    return { base, positions, colors, speed };
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const motion = sceneStore.reducedMotion ? 0 : 1;
    const t = state.clock.elapsedTime * motion;
    // Particles drift upward over time and move with the page as you scroll (parallax)
    const scroll = (window.scrollY / window.innerHeight) * 1.6;
    const attr = points.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      // Nearer particles move faster with scroll for depth
      const depth = (base[ix + 2] + 8) / 9;
      let y = base[ix + 1] + t * speed[i] + scroll * (0.5 + depth);
      y = ((((y + RANGE_Y / 2) % RANGE_Y) + RANGE_Y) % RANGE_Y) - RANGE_Y / 2;
      arr[ix] = base[ix] + Math.sin(t * 0.3 + i) * 0.2;
      arr[ix + 1] = y;
      arr[ix + 2] = base[ix + 2];
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.09}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

/** Gentle camera parallax from the pointer. */
function PointerRig() {
  const { camera } = useThree();
  useFrame((_, delta) => {
    const motion = sceneStore.reducedMotion ? 0 : 1;
    const d = Math.min(delta, 0.05);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, sceneStore.pointer.x * 0.6 * motion, 2, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, sceneStore.pointer.y * 0.4 * motion, 2, d);
    camera.lookAt(0, 0, -2);
  });
  return null;
}

type Props = { active: boolean; section: string; isMobile: boolean };

export default function AmbientScene({ active, section, isMobile }: Props) {
  const activeRef = useRef(section);
  activeRef.current = section;
  const glow = useMemo(() => createGlowTexture(128), []);
  useEffect(() => () => glow.dispose(), [glow]);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10], fov: 50, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <fog attach="fog" args={["#07110B", 9, 20]} />
      <DriftParticles count={isMobile ? 260 : 620} sprite={glow} />
      {SHAPES.map((def) => (
        <SectionShape key={def.id} def={def} activeRef={activeRef} glow={glow} isMobile={isMobile} />
      ))}
      <PointerRig />
    </Canvas>
  );
}
