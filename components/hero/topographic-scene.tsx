'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { forwardRef, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

/**
 * Topographic Scene — the institutional WebGL hero.
 *
 * What you see:
 *   · A low-poly relief of Eastern India (procedural Perlin heightmap,
 *     standing in for SRTM tile until proper data is wired)
 *   · Matte stone palette — Warm Paper ground, Maroon contour lines
 *   · A thin Saffron volumetric beam rising from Siliguri (26.71°N, 88.43°E)
 *   · 12° camera dolly orbit driven by Lenis scroll progress
 *   · Slow ambient breathing — beam pulses on a 4s cycle
 *
 * Why this and not a galaxy / particles:
 *   The CoE's location is the thesis. A cartographic relief is institutional
 *   (Survey of India, IFC reports, World Bank atlases). A galaxy is startup.
 *
 * Reduced motion: caller falls back to MeshGradient stillness.
 */

interface Props {
  /** Optional 0→1 scroll progress for camera dolly. Falls back to internal scroll. */
  progress?: MotionValue<number>;
}

export function TopographicScene({ progress }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.2, 2.4], fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <SceneContent progress={progress} />
    </Canvas>
  );
}

/* ---------------------------------------------------------------------- */

function SceneContent({ progress }: Props) {
  const { camera } = useThree();
  const baseY = 1.2;
  const baseZ = 2.4;
  const meshRef = useRef<THREE.Mesh | null>(null);
  const beamRef = useRef<THREE.Mesh | null>(null);
  const beamCoreRef = useRef<THREE.Mesh | null>(null);

  // Fallback scroll if no progress motion-value provided
  const { scrollYProgress } = useScroll();
  const scroll = useTransform(progress ?? scrollYProgress, [0, 1], [0, 1]);

  // Drive camera dolly + beam pulse
  useFrame((state) => {
    const t = scroll.get();
    const angle = (Math.PI / 15) * (t - 0.5);   // ±12° about y-axis
    const radius = baseZ;
    camera.position.x = Math.sin(angle) * radius;
    camera.position.z = Math.cos(angle) * radius;
    camera.position.y = baseY - t * 0.25;
    camera.lookAt(0, 0.05, 0);

    // Beam breathing
    const time = state.clock.getElapsedTime();
    const breath = 0.85 + 0.15 * Math.sin(time * (2 * Math.PI / 4)); // 4s cycle
    if (beamRef.current) {
      const m = beamRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.18 * breath;
    }
    if (beamCoreRef.current) {
      const m = beamCoreRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.85 * breath;
    }

    // Subtle mesh sway — Lenis-coupled but bounded
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(time * 0.1) * 0.008;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} color="#FAF6EE" />
      <directionalLight position={[3, 6, 4]} intensity={0.85} color="#FBE3CE" />
      <directionalLight position={[-3, 2, -1]} intensity={0.35} color="#A7461A" />

      <group rotation={[-Math.PI / 2.6, 0, 0]} position={[0, -0.15, 0]}>
        <TopographicMesh ref={meshRef} />
        <ContourLines />
        <SiliguriBeam beamRef={beamRef} beamCoreRef={beamCoreRef} />
        <BasePlane />
      </group>
    </>
  );
}

/* ---------------------------------------------------------------------- */

/** Procedural Perlin-ish heightmap (sums of sines) — stands in for SRTM
 *  until the real tile is wired. Tuned so the central-right peaks read as
 *  Himalayan foothills, the south-east tapers into Bangladesh delta. */
function heightAt(x: number, z: number): number {
  // Normalised inputs roughly -1..+1 across the patch
  const px = x;
  const pz = z;
  let h = 0;

  // Big mountains in the north-east (Bhutan + Sikkim)
  h += Math.exp(-((px - 0.5) ** 2 + (pz - 0.55) ** 2) * 6) * 1.6;

  // Nepali ridge in the west
  h += Math.exp(-((px + 0.55) ** 2 + (pz - 0.4) ** 2) * 5) * 1.1;

  // Siliguri pass — a narrow saddle between Nepal and Bhutan ridges
  h += Math.exp(-((px - 0.0) ** 2 + (pz - 0.30) ** 2) * 18) * -0.25;

  // Gentle Gangetic plain in the south
  h += Math.exp(-((pz + 0.4) ** 2) * 3) * 0.05;

  // Multi-frequency noise overlay (faux Perlin)
  h += Math.sin(px * 6.0 + pz * 4.0) * 0.06;
  h += Math.sin(px * 14.0 - pz * 9.0 + 1.2) * 0.025;
  h += Math.sin(px * 28.0 + pz * 23.0 - 2.4) * 0.012;
  h += Math.sin(px * 55.0 - pz * 47.0 + 4.1) * 0.006;

  return Math.max(0, h - 0.05);
}

const TopographicMesh = forwardRef<THREE.Mesh>(function TopographicMesh(_, ref) {
  const geometry = useMemo(() => {
    const size = 4.6;
    const segs = 220;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / (size / 2);
      const y = pos.getY(i) / (size / 2);     // z in world after rotation
      pos.setZ(i, heightAt(x, y));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh ref={ref} geometry={geometry} receiveShadow>
      <meshStandardMaterial
        color="#E8E0CC"           // warm-paper-200 — matte stone
        roughness={0.95}
        metalness={0.0}
        flatShading
      />
    </mesh>
  );
});

/* ---------------------------------------------------------------------- */

/** Iso-contour overlay — thin maroon lines at fixed elevations */
function ContourLines() {
  const lines = useMemo(() => {
    const out: THREE.Line[] = [];
    const size = 4.6;
    const segs = 160;
    const half = size / 2;
    const levels = [0.10, 0.25, 0.45, 0.70, 0.95, 1.25];

    for (const level of levels) {
      const positions: number[] = [];

      // March across rows
      for (let j = 0; j < segs; j++) {
        const z0 = -half + (j / segs) * size;
        const z1 = -half + ((j + 1) / segs) * size;
        for (let i = 0; i < segs - 1; i++) {
          const x0 = -half + (i / segs) * size;
          const x1 = -half + ((i + 1) / segs) * size;
          const h00 = heightAt(x0 / half, z0 / half);
          const h10 = heightAt(x1 / half, z0 / half);
          const h11 = heightAt(x1 / half, z1 / half);
          const h01 = heightAt(x0 / half, z1 / half);
          // Test each cell edge for crossing — emit if crossing found
          tryEdge(positions, x0, z0, h00, x1, z0, h10, level);
          tryEdge(positions, x1, z0, h10, x1, z1, h11, level);
          tryEdge(positions, x1, z1, h11, x0, z1, h01, level);
          tryEdge(positions, x0, z1, h01, x0, z0, h00, level);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({
        color: '#6F1D1B',
        transparent: true,
        opacity: 0.55,
      });
      out.push(new THREE.LineSegments(geo, mat) as unknown as THREE.Line);
    }
    return out;
  }, []);

  return (
    <group position={[0, 0, 0.001]}>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
    </group>
  );
}

function tryEdge(out: number[], x1: number, z1: number, h1: number, x2: number, z2: number, h2: number, lvl: number) {
  if ((h1 - lvl) * (h2 - lvl) >= 0) return; // no crossing
  const t = (lvl - h1) / (h2 - h1);
  const x = x1 + t * (x2 - x1);
  const z = z1 + t * (z2 - z1);
  out.push(x, z, lvl);
}

/* ---------------------------------------------------------------------- */

/** Saffron volumetric beam rising from Siliguri's normalised position */
function SiliguriBeam({
  beamRef,
  beamCoreRef,
}: {
  beamRef: React.MutableRefObject<THREE.Mesh | null>;
  beamCoreRef: React.MutableRefObject<THREE.Mesh | null>;
}) {
  // Siliguri at roughly (0.0, 0.30) in our normalised patch — the saddle
  const x = 0.0 * 2.3;     // half = 2.3
  const y = 0.30 * 2.3;
  const baseH = heightAt(0.0, 0.30);

  return (
    <group position={[x, y, baseH + 0.02]}>
      {/* Outer glow cone */}
      <mesh ref={beamRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.4]}>
        <coneGeometry args={[0.42, 2.8, 32, 1, true]} />
        <meshBasicMaterial
          color="#E87722"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Inner core */}
      <mesh ref={beamCoreRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.4]}>
        <cylinderGeometry args={[0.022, 0.018, 2.8, 24, 1, true]} />
        <meshBasicMaterial
          color="#FBE3CE"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Footprint pulse */}
      <mesh rotation={[0, 0, 0]} position={[0, 0, 0.005]}>
        <ringGeometry args={[0.04, 0.10, 32]} />
        <meshBasicMaterial color="#A7461A" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      {/* Base dot */}
      <mesh rotation={[0, 0, 0]} position={[0, 0, 0.01]}>
        <circleGeometry args={[0.03, 24]} />
        <meshBasicMaterial color="#A7461A" />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------------------------- */

/** A subtle base plane catches light below the relief — gives the mesh
 *  visible thickness rather than floating in space */
function BasePlane() {
  return (
    <mesh position={[0, 0, -0.04]}>
      <planeGeometry args={[6, 6]} />
      <meshBasicMaterial color="#FAF6EE" />
    </mesh>
  );
}

