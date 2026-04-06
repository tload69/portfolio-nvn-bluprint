import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Stars } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function FloatingGeometry({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[0.6, 1]} />
        <MeshDistortMaterial color={color} speed={2} distort={0.3} roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  );
}

function WobblySphere({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={2}>
      <mesh position={position}>
        <torusKnotGeometry args={[0.4, 0.15, 100, 16]} />
        <MeshWobbleMaterial color={color} factor={0.4} speed={2} roughness={0.1} metalness={0.9} />
      </mesh>
    </Float>
  );
}

function GridFloor() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 2;
    }
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[40, 40, '#00ffaa', '#00ffaa']}
      position={[0, -3, 0]}
      rotation={[0, 0, 0]}
    >
      <meshBasicMaterial opacity={0.08} transparent color="#00ffaa" />
    </gridHelper>
  );
}

function ParticleField() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
      ref.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00ffaa" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.15} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#00ffaa" />
        <pointLight position={[-5, -3, 3]} intensity={0.5} color="#a855f7" />
        <pointLight position={[0, 3, -5]} intensity={0.3} color="#f59e0b" />

        <FloatingGeometry position={[-3, 1.5, -2]} color="#00ffaa" speed={0.8} />
        <FloatingGeometry position={[3.5, -1, -3]} color="#a855f7" speed={1.2} />
        <WobblySphere position={[2, 2, -4]} color="#00ffaa" />
        <FloatingGeometry position={[-2, -2, -1]} color="#f59e0b" speed={0.6} />

        <ParticleField />
        <Stars radius={50} depth={50} count={1000} factor={3} saturation={0} fade speed={1} />
        <GridFloor />

        <fog attach="fog" args={['#0a0a12', 5, 20]} />
      </Canvas>
    </div>
  );
}
