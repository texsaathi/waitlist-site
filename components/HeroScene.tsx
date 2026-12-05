'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';

/** Basket-weave texture drawn once on a canvas: gold warp threads over indigo weft threads. */
function makeWeaveTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  x.fillStyle = '#0c1238';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const horizontal = (i + j) % 2 === 0;
      x.fillStyle = horizontal ? '#E8B84A' : '#4452C4';
      if (horizontal) x.fillRect(i * 32, j * 32 + 4, 32, 24);
      else x.fillRect(i * 32 + 4, j * 32, 24, 32);
      x.fillStyle = 'rgba(255,255,255,.22)';
      if (horizontal) x.fillRect(i * 32, j * 32 + 7, 32, 4);
      else x.fillRect(i * 32 + 7, j * 32, 4, 32);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 4);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Fabric({ reduced }: { reduced: boolean }) {
  const geo = useRef<THREE.PlaneGeometry>(null);
  const settled = useRef(false);
  const map = useMemo(makeWeaveTexture, []);

  useFrame(({ clock }) => {
    const g = geo.current;
    if (!g || (reduced && settled.current)) return;
    const t = reduced ? 0 : clock.elapsedTime * 0.8;
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      pos.setZ(i, Math.sin(px * 0.9 + t) * 0.38 + Math.sin(py * 1.3 + t * 1.2) * 0.22);
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    settled.current = true;
  });

  return (
    <mesh rotation={[-0.95, 0, 0.35]} position={[0.8, -0.9, -2.2]}>
      <planeGeometry ref={geo} args={[10, 10, 64, 64]} />
      <meshStandardMaterial map={map} side={THREE.DoubleSide} roughness={0.55} metalness={0.25} />
    </mesh>
  );
}

/** Two linked rings: indigo (XY plane) and saffron (XZ plane) pass through each other. */
function Rings({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = reduced ? 0 : clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, Math.sin(t * 0.6) * 0.5 + pointer.x * 0.6, 0.06);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.25 - pointer.y * 0.4, 0.06);
  });

  return (
    <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={group} scale={1.25}>
        <mesh position={[-0.6, 0, 0]}>
          <torusGeometry args={[1, 0.26, 40, 96]} />
          <meshStandardMaterial color="#4452C4" metalness={0.65} roughness={0.25} envMapIntensity={1.2} />
        </mesh>
        <mesh position={[0.6, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.26, 40, 96]} />
          <meshStandardMaterial color="#F5A524" metalness={0.75} roughness={0.28} envMapIntensity={1.2} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene({ active }: { active: boolean }) {
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 38 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 6]} intensity={1.6} color="#ffe2a8" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#2dd4bf" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} color="#ffe2a8" position={[3, 4, 5]} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={3} color="#2DD4BF" position={[-5, 0, 2]} scale={4} />
        <Lightformer form="rect" intensity={2} color="#4452C4" position={[0, -4, 3]} scale={[8, 2, 1]} />
      </Environment>
      <Fabric reduced={reduced} />
      <Rings reduced={reduced} />
      <Sparkles count={50} scale={[9, 6, 5]} size={2.5} speed={reduced ? 0 : 0.35} color="#E8C77A" />
    </Canvas>
  );
}
