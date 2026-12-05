'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles, Stars } from '@react-three/drei';

const GOLD = '#F5A524';
const GOLD_LIGHT = '#E8C77A';
const TEAL = '#2DD4BF';
const SKY = '#29C7E0';
const R = 1.7; // globe radius

/** Evenly spread points on a sphere (Fibonacci lattice) - gives the dotted "world" surface. */
function fibonacciSphere(n: number, r: number) {
  const a = new Float32Array(n * 3);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = g * i;
    a[i * 3] = Math.cos(th) * rad * r;
    a[i * 3 + 1] = y * r;
    a[i * 3 + 2] = Math.sin(th) * rad * r;
  }
  return a;
}

/** Small seeded random so the network looks the same on every load. */
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Glowing wireframe globe with trade-route arcs between gold city nodes. */
function Globe({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  const { dots, nodes, arcs } = useMemo(() => {
    const dots = fibonacciSphere(1500, R);
    const rand = rng(42);
    const nodeVecs: THREE.Vector3[] = [];
    const nodeArr = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
      const v = new THREE.Vector3(rand() - 0.5, (rand() - 0.5) * 1.4, rand() - 0.5).normalize().multiplyScalar(R * 1.005);
      nodeVecs.push(v);
      nodeArr.set([v.x, v.y, v.z], i * 3);
    }
    const arcs: THREE.Line[] = [];
    for (let i = 0; i < 16; i++) {
      const a = nodeVecs[Math.floor(rand() * nodeVecs.length)];
      const b = nodeVecs[Math.floor(rand() * nodeVecs.length)];
      if (a === b) continue;
      const lift = 1 + 0.12 + a.distanceTo(b) * 0.12;
      const mid = a.clone().add(b).normalize().multiplyScalar(R * lift);
      const pts = new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(40);
      const mat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
      arcs.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }
    return { dots, nodes: nodeArr, arcs };
  }, []);

  useFrame((_, dt) => {
    if (!reduced && group.current) group.current.rotation.y += dt * 0.12;
  });

  return (
    <group ref={group} rotation={[0.25, 0, 0.1]}>
      {/* soft inner body and outer atmosphere glow */}
      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color="#0e4a6b" transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[R * 1.12, 48, 48]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.09} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* latitude / longitude grid */}
      <mesh>
        <sphereGeometry args={[R, 36, 24]} />
        <meshBasicMaterial color={TEAL} wireframe transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* dotted surface */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={dots.length / 3} array={dots} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#8CF2E6" size={0.022} sizeAttenuation transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      {/* gold city nodes + routes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodes.length / 3} array={nodes} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color={GOLD} size={0.09} sizeAttenuation transparent opacity={1} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      {arcs.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
    </group>
  );
}

/** A flowing fabric ribbon that swoops around the globe. */
function makeRibbon(radius: number, width: number, twist: number, wave: number, seg = 220) {
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    const c = new THREE.Vector3(Math.cos(a) * radius, Math.sin(a * 3) * wave, Math.sin(a) * radius);
    const r = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const tw = Math.sin(a * 2) * twist;
    const w = r.multiplyScalar(Math.cos(tw)).add(new THREE.Vector3(0, Math.sin(tw), 0));
    const p1 = c.clone().addScaledVector(w, width / 2);
    const p2 = c.clone().addScaledVector(w, -width / 2);
    pos.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    if (i < seg) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function Ribbon(props: {
  radius: number;
  width: number;
  twist: number;
  wave: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
  opacity?: number;
  reduced: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => makeRibbon(props.radius, props.width, props.twist, props.wave), [props.radius, props.width, props.twist, props.wave]);
  useFrame((_, dt) => {
    if (!props.reduced && mesh.current) mesh.current.rotation.y += dt * props.speed;
  });
  return (
    <group rotation={props.tilt}>
      <mesh ref={mesh} geometry={geo}>
        <meshStandardMaterial
          color={props.color}
          emissive={props.color}
          emissiveIntensity={0.25}
          metalness={0.45}
          roughness={0.35}
          side={THREE.DoubleSide}
          transparent={props.opacity !== undefined}
          opacity={props.opacity ?? 1}
        />
      </mesh>
    </group>
  );
}

/** A rolled bolt of fabric orbiting the globe while it tumbles. */
function Roll(props: {
  color: string;
  dark: string;
  radius: number;
  speed: number;
  phase: number;
  tilt: [number, number, number];
  scale?: number;
  reduced: boolean;
}) {
  const pivot = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (props.reduced) return;
    if (pivot.current) pivot.current.rotation.y += dt * props.speed;
    if (body.current) {
      body.current.rotation.x += dt * 0.7;
      body.current.rotation.z += dt * 0.45;
    }
  });
  return (
    <group rotation={props.tilt}>
      <group ref={pivot} rotation={[0, props.phase, 0]}>
        <group ref={body} position={[props.radius, 0, 0]} scale={props.scale ?? 1} rotation={[0.8, 0, 0.6]}>
          <mesh>
            <cylinderGeometry args={[0.26, 0.26, 1, 40]} />
            <meshStandardMaterial color={props.color} metalness={0.35} roughness={0.45} emissive={props.color} emissiveIntensity={0.12} />
          </mesh>
          {[-0.3, 0, 0.3].map((y) => (
            <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.262, 0.01, 8, 40]} />
              <meshStandardMaterial color={props.dark} />
            </mesh>
          ))}
          {[0.501, -0.501].map((y) => (
            <group key={y} position={[0, y, 0]} rotation={[y > 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0]}>
              <mesh>
                <ringGeometry args={[0.08, 0.26, 40]} />
                <meshStandardMaterial color={props.dark} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0, 0, 0.002]}>
                <circleGeometry args={[0.08, 24]} />
                <meshBasicMaterial color="#060a22" />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

function World({ reduced }: { reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => {
    const g = root.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.x * 0.35, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.25, 0.05);
  });
  return (
    <group ref={root} scale={0.82}>
      <Globe reduced={reduced} />
      <Ribbon radius={2.45} width={0.55} twist={1.1} wave={0.18} color={GOLD} tilt={[0.55, 0, -0.3]} speed={0.22} reduced={reduced} />
      <Ribbon radius={2.3} width={0.38} twist={-0.9} wave={0.14} color={SKY} tilt={[-0.5, 0, 0.45]} speed={-0.18} opacity={0.85} reduced={reduced} />
      <Roll color={GOLD} dark="#b8780f" radius={2.9} speed={0.28} phase={0.3} tilt={[0.45, 0, 0.1]} reduced={reduced} />
      <Roll color={SKY} dark="#1a8aa0" radius={2.8} speed={0.24} phase={2.2} tilt={[-0.4, 0, -0.2]} scale={0.9} reduced={reduced} />
      <Roll color={GOLD_LIGHT} dark="#b8902f" radius={3.0} speed={-0.2} phase={4.1} tilt={[0.2, 0, 0.5]} scale={0.95} reduced={reduced} />
      <Roll color={SKY} dark="#1a8aa0" radius={2.7} speed={-0.26} phase={5.3} tilt={[0.7, 0, -0.5]} scale={0.8} reduced={reduced} />
      <Roll color={GOLD} dark="#b8780f" radius={3.1} speed={0.17} phase={1.2} tilt={[-0.15, 0, 0.35]} scale={0.85} reduced={reduced} />
    </group>
  );
}

export default function HeroScene({ active }: { active: boolean }) {
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8.2], fov: 38 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 4, 6]} intensity={1.5} color="#ffe2a8" />
      <pointLight position={[-5, -2, 3]} intensity={30} color={TEAL} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} color="#ffe2a8" position={[3, 4, 5]} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={3} color={TEAL} position={[-5, 0, 2]} scale={4} />
        <Lightformer form="rect" intensity={2} color="#4452C4" position={[0, -4, 3]} scale={[8, 2, 1]} />
      </Environment>
      <Stars radius={30} depth={20} count={700} factor={3} fade speed={reduced ? 0 : 0.6} />
      <Sparkles count={40} scale={[9, 6, 5]} size={2.5} speed={reduced ? 0 : 0.3} color={GOLD_LIGHT} />
      <World reduced={reduced} />
    </Canvas>
  );
}
