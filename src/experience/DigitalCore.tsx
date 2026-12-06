import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

const token = (name: string, fallback: string) => {
  if (typeof window === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value ? `hsl(${value})` : fallback;
};

const OrbitalSculpture = ({ reduced }: { reduced: boolean }) => {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const metal = useMemo(() => token('--scene-metal', '#B99A68'), []);
  const surface = useMemo(() => token('--scene-surface', '#4D4A44'), []);
  const light = useMemo(() => token('--scene-light', '#F2EFE8'), []);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.32 + state.clock.elapsedTime * 0.07, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.22, 3, delta);
    if (core.current) core.current.rotation.z += delta * 0.08;
    if (ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.09;
  });

  return (
    <group ref={group} rotation={[0.12, -0.25, 0]}>
      <mesh ref={core} castShadow>
        <icosahedronGeometry args={[1.23, 2]} />
        <meshStandardMaterial color={surface} metalness={0.9} roughness={0.2} flatShading />
      </mesh>
      <mesh scale={1.015}>
        <icosahedronGeometry args={[1.23, 2]} />
        <meshBasicMaterial color={metal} wireframe transparent opacity={0.38} />
      </mesh>
      <mesh ref={ringA} rotation={[1.08, 0.2, 0.25]}>
        <torusGeometry args={[1.85, 0.017, 12, 180]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.2} />
      </mesh>
      <mesh ref={ringB} rotation={[0.35, 0.9, -0.45]}>
        <torusGeometry args={[1.58, 0.01, 10, 160]} />
        <meshStandardMaterial color={light} metalness={0.8} roughness={0.3} transparent opacity={0.52} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((n) => {
        const a = (n / 6) * Math.PI * 2;
        return (
          <mesh key={n} position={[Math.cos(a) * 1.85, Math.sin(a) * 1.85, Math.sin(a * 2) * 0.22]}>
            <sphereGeometry args={[n % 2 ? 0.045 : 0.065, 16, 16]} />
            <meshStandardMaterial color={metal} emissive={metal} emissiveIntensity={0.25} metalness={0.7} roughness={0.25} />
          </mesh>
        );
      })}
      <points rotation={[0.3, 0.2, 0]}>
        <sphereGeometry args={[2.45, 28, 18]} />
        <pointsMaterial color={metal} size={0.012} transparent opacity={0.42} sizeAttenuation />
      </points>
    </group>
  );
};

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

const StaticSignature = () => (
  <div className="scene-fallback" role="img" aria-label="Abstract orbital AI sculpture">
    <span /><span /><span />
  </div>
);

const DigitalCore = () => {
  const reduced = useReducedMotion() ?? false;
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <SceneBoundary fallback={<StaticSignature />}>
        <Suspense fallback={<StaticSignature />}>
          <Canvas
            dpr={[1, 1.6]}
            camera={{ position: [0, 0, 5.4], fov: 43 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={reduced ? 'demand' : 'always'}
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 5, 5]} intensity={3.1} color={token('--scene-light', '#F2EFE8')} />
            <pointLight position={[-4, -2, 3]} intensity={38} color={token('--scene-metal', '#B99A68')} distance={10} />
            <OrbitalSculpture reduced={reduced} />
          </Canvas>
        </Suspense>
      </SceneBoundary>
    </div>
  );
};

export default DigitalCore;
