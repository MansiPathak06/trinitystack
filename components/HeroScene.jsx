'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// A single drifting wireframe shape
function FloatingShape({ position, geometry, scale, speed, rotationAxis, color }) {
  const meshRef = useRef(null);
  const initialY = position[1];
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    // gentle vertical drift
    meshRef.current.position.y = initialY + Math.sin(t * 0.3 * speed + offset) * 0.6;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.2 * speed + offset) * 0.4;

    // slow continuous rotation
    meshRef.current.rotation.x += 0.0009 * speed * rotationAxis[0];
    meshRef.current.rotation.y += 0.0012 * speed * rotationAxis[1];
    meshRef.current.rotation.z += 0.0006 * speed * rotationAxis[2];

    // subtle parallax toward pointer
    const px = state.pointer.x * 0.5;
    const py = state.pointer.y * 0.5;
    meshRef.current.position.x += (px - meshRef.current.position.x * 0.02) * 0.002;
    meshRef.current.position.y += (py - meshRef.current.position.y * 0.02) * 0.001;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.42} />
    </mesh>
  );
}

function HoloCore() {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.22;
    groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.18;
    groupRef.current.position.x = state.pointer.x * 0.35;
    groupRef.current.position.y = state.pointer.y * 0.18;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.8}>
      <group ref={groupRef} position={[2.2, 0.35, -2.7]}>
        <mesh>
          <torusKnotGeometry args={[1.05, 0.22, 180, 18]} />
          <MeshDistortMaterial
            color="#5EEAD4"
            emissive="#0EA5E9"
            emissiveIntensity={0.55}
            roughness={0.18}
            metalness={0.78}
            distort={0.28}
            speed={1.9}
          />
        </mesh>
        <mesh scale={1.48}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#F472B6" wireframe transparent opacity={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

function Particles({ count = 260 }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 22 - 5;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.018;
    pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#5EEAD4" size={0.045} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function Scene() {
  const shapes = useMemo(
    () => [
      {
        position: [-4.5, 1.5, -3],
        geometry: <icosahedronGeometry args={[1.1, 0]} />,
        scale: 1,
        speed: 1,
        rotationAxis: [1, 1, 0],
        color: '#5EEAD4',
      },
      {
        position: [4.5, -1, -4],
        geometry: <octahedronGeometry args={[1.3, 0]} />,
        scale: 1,
        speed: 0.7,
        rotationAxis: [0, 1, 1],
        color: '#F472B6',
      },
      {
        position: [3, 2.5, -6],
        geometry: <boxGeometry args={[1.4, 1.4, 1.4]} />,
        scale: 1,
        speed: 1.3,
        rotationAxis: [1, 0, 1],
        color: '#5EEAD4',
      },
      {
        position: [-3.5, -2, -5],
        geometry: <torusGeometry args={[0.9, 0.32, 8, 24]} />,
        scale: 1,
        speed: 0.9,
        rotationAxis: [0, 1, 0],
        color: '#F6C177',
      },
      {
        position: [0, 3.2, -7],
        geometry: <tetrahedronGeometry args={[1.2, 0]} />,
        scale: 1,
        speed: 1.1,
        rotationAxis: [1, 1, 1],
        color: '#8B92A3',
      },
      {
        position: [-1.5, -3, -4],
        geometry: <icosahedronGeometry args={[0.7, 0]} />,
        scale: 1,
        speed: 1.4,
        rotationAxis: [1, 0, 0],
        color: '#5EEAD4',
      },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 3]} intensity={2.2} color="#5EEAD4" />
      <pointLight position={[-3, -2, 2]} intensity={1.7} color="#F472B6" />
      <Sparkles count={60} speed={0.35} size={2.8} scale={[12, 6, 8]} color="#F6C177" opacity={0.3} />
      <HoloCore />
      <Particles count={260} />
      {shapes.map((s, i) => (
        <FloatingShape key={i} {...s} />
      ))}
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="fixed inset-0 -z-10 opacity-80">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
