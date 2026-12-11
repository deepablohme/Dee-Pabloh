import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, Sphere, MeshDistortMaterial, Grid } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);
  
  const points = useMemo(() => {
    const p = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      p[i * 3] = (Math.random() - 0.5) * 15;
      p[i * 3 + 1] = (Math.random() - 0.5) * 15;
      p[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return p;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.03;
    ref.current.rotation.z = t * 0.01;
    
    // Wave effect
    const positions = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < 3000; i++) {
        const x = positions[i * 3];
        const y = positions[i * 3 + 1];
        positions[i * 3 + 2] += Math.sin(t + (x + y)) * 0.002;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group rotation={[0, 0, Math.PI / 8]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#666666"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.3}
        />
      </Points>
    </group>
  );
}

function TechnicalGrid() {
  return (
    <group position={[0, -4, 0]}>
      <Grid 
        infiniteGrid 
        fadeDistance={30} 
        fadeStrength={5} 
        cellSize={1} 
        sectionSize={5} 
        sectionColor="#ffffff" 
        sectionThickness={1} 
        cellColor="#ffffff" 
        cellThickness={0.5} 
      />
    </group>
  );
}

function CentralCore() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
    
    // Pulse scale
    const s = 1 + Math.sin(t * 2) * 0.05;
    meshRef.current.scale.set(s, s, s);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, -2]}>
        <icosahedronGeometry args={[2, 15]} />
        <meshStandardMaterial 
          color="#ee8a00" 
          wireframe 
          transparent 
          opacity={0.15} 
          emissive="#ee8a00"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

function DecorativeElements() {
  return (
    <>
      <Float speed={5} rotationIntensity={2} floatIntensity={2}>
        <Sphere args={[0.5, 32, 32]} position={[-5, 2, -5]}>
          <MeshDistortMaterial
            color="#ee8a00"
            speed={4}
            distort={0.6}
            radius={0.5}
            opacity={0.2}
            transparent
          />
        </Sphere>
      </Float>
      
      <Float speed={3} rotationIntensity={1} floatIntensity={3}>
        <mesh position={[6, -2, -4]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color="#006d32" 
            wireframe 
            transparent 
            opacity={0.2} 
          />
        </mesh>
      </Float>
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 5, 20]} />
        
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ee8a00" />
        <spotLight 
          position={[-10, 20, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={2} 
          castShadow 
        />
        
        <ParticleField />
        <TechnicalGrid />
        <CentralCore />
        <DecorativeElements />
      </Canvas>
    </div>
  );
}
