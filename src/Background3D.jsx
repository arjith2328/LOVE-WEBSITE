import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Stars, MeshDistortMaterial } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

// Themes based on story progress
const themes = {
  0: { bg: '#050204', heart: '#ff0a54', light1: '#ff477e', light2: '#ffca3a', bloom: 1.5 },
  1: { bg: '#080208', heart: '#7209b7', light1: '#b5179e', light2: '#4cc9f0', bloom: 2.0 },
  2: { bg: '#020508', heart: '#4cc9f0', light1: '#4361ee', light2: '#4895ef', bloom: 1.8 },
  3: { bg: '#080502', heart: '#fb8500', light1: '#ffb703', light2: '#ffca3a', bloom: 2.2 },
  4: { bg: '#050204', heart: '#ff0a54', light1: '#f72585', light2: '#ffca3a', bloom: 1.5 },
  'proposal': { bg: '#0a0205', heart: '#e01e37', light1: '#da1e37', light2: '#ffca3a', bloom: 2.5 },
  'accepted': { bg: '#020805', heart: '#ffd700', light1: '#9ef01a', light2: '#ffff3f', bloom: 3.0 },
  'sky': { bg: '#0a1d2e', heart: '#4cc9f0', light1: '#4895ef', light2: '#caf0f8', bloom: 1.5 },
  'gifts': { bg: '#100014', heart: '#ff00ff', light1: '#7b2cbf', light2: '#e0aaff', bloom: 2.0 },
  'wedding': { bg: '#1a0d0d', heart: '#ffffff', light1: '#ffd700', light2: '#ffb3c1', bloom: 2.5 },
  'inquiry': { bg: '#0b0014', heart: '#9d4edd', light1: '#5a189a', light2: '#ff9e00', bloom: 2.0 }
};

function Rig() {
  const { camera, mouse } = useThree();
  const vec = new THREE.Vector3();
  return useFrame(() => {
    camera.position.lerp(vec.set(mouse.x * 2, mouse.y * 2, 12), 0.05);
    camera.lookAt(0, 0, 0);
  });
}

function MouseLight() {
  const lightRef = useRef();
  const { mouse, viewport } = useThree();
  
  useFrame(() => {
    if (lightRef.current) {
      const x = (mouse.x * viewport.width) / 2;
      const y = (mouse.y * viewport.height) / 2;
      lightRef.current.position.set(x, y, 2);
    }
  });

  return <pointLight ref={lightRef} intensity={2} color="#fff" distance={10} />;
}

function HeartGeometry() {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const x = -0.25;
    const y = -0.3;
    s.moveTo(x + 0.25, y + 0.25);
    s.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
    s.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
    s.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95);
    s.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
    s.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
    s.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
    return s;
  }, []);

  const extrudeSettings = useMemo(() => ({ 
    depth: 0.15, 
    bevelEnabled: true, 
    bevelSegments: 3, 
    steps: 1, 
    bevelSize: 0.05, 
    bevelThickness: 0.05 
  }), []);

  return <extrudeGeometry args={[shape, extrudeSettings]} />;
}

function HeartStream({ theme }) {
  const count = 1500;
  const meshRef = useRef();
  const [dummy] = useState(() => new THREE.Object3D());
  
  const particles = useMemo(() => {
    return new Array(count).fill().map(() => ({
      x: (Math.random() - 0.5) * 60,
      y: (Math.random() - 0.5) * 60,
      z: (Math.random() - 0.5) * 40 - 20,
      speed: 0.008 + Math.random() * 0.03,
      drift: (Math.random() - 0.5) * 0.015,
      scale: 0.004 + Math.random() * 0.012,
      rotation: Math.random() * Math.PI
    }));
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    particles.forEach((p, i) => {
      // Flowing movement: Upwards and slightly sideways
      p.y += p.speed;
      p.x += p.drift + Math.sin(t + p.z) * 0.005;
      
      // Reset position when out of bounds
      if (p.y > 25) {
        p.y = -25;
        p.x = (Math.random() - 0.5) * 50;
      }
      if (Math.abs(p.x) > 30) {
        p.x = (p.x > 0 ? -1 : 1) * 30;
      }
      
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.rotation.set(t * 0.2, p.rotation + t * 0.5, 0);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <HeartGeometry />
      <meshStandardMaterial 
        color={theme.heart} 
        emissive={theme.heart} 
        emissiveIntensity={3} 
        transparent 
        opacity={0.3} 
      />
    </instancedMesh>
  );
}

function FloatingHearts({ theme }) {
  const [items] = useState(() => {
    return new Array(100).fill().map(() => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 25 - 10
      ],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
      scale: 0.03 + Math.random() * 0.1,
      speed: 0.05 + Math.random() * 0.15
    }));
  });

  return (
    <group>
      {items.map((item, i) => (
        <Float 
          key={i} 
          position={item.position} 
          rotation={item.rotation} 
          speed={item.speed * 4} 
          rotationIntensity={2} 
          floatIntensity={3}
        >
          <mesh scale={item.scale}>
            <HeartGeometry />
            <meshStandardMaterial 
              color={theme.heart}
              emissive={theme.heart}
              emissiveIntensity={1}
              roughness={0.05}
              metalness={0.9}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Bird({ position, speed, factor }) {
  const birdRef = useRef();
  const wingLRef = useRef();
  const wingRRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const phase = t * speed + factor;
    
    // Flight path: Circular with some vertical oscillation
    const radius = 8 + factor * 5;
    if (birdRef.current) {
      birdRef.current.position.x = Math.cos(phase) * radius;
      birdRef.current.position.z = Math.sin(phase) * radius;
      birdRef.current.position.y = position[1] + Math.sin(phase * 0.5) * 3;
      
      // Look towards direction of travel
      birdRef.current.rotation.y = -phase + Math.PI;
    }

    // Wing flapping
    const flap = Math.sin(t * 10 + factor * 10) * 0.6;
    if (wingLRef.current) wingLRef.current.rotation.z = flap;
    if (wingRRef.current) wingRRef.current.rotation.z = -flap;
  });

  return (
    <group ref={birdRef}>
      {/* Body */}
      <mesh scale={[0.2, 0.1, 0.4]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {/* Wings */}
      <group position={[0.2, 0, 0]} ref={wingLRef}>
        <mesh position={[0.3, 0, 0]} scale={[0.6, 0.05, 0.3]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#fff" side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group position={[-0.2, 0, 0]} ref={wingRRef}>
        <mesh position={[-0.3, 0, 0]} scale={[0.6, 0.05, 0.3]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#fff" side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function Birds({ count = 25 }) {
  const birdsArr = useMemo(() => {
    return new Array(count).fill().map(() => ({
      position: [(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10],
      speed: 0.3 + Math.random() * 0.5,
      factor: Math.random() * 100
    }));
  }, [count]);

  return (
    <group>
      {birdsArr.map((bird, i) => (
        <Bird key={i} {...bird} />
      ))}
    </group>
  );
}

function HeroHeart({ theme }) {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t / 2) * 0.4;
      meshRef.current.position.y = Math.sin(t) * 0.15;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={1.8}>
        <HeartGeometry />
        <MeshDistortMaterial
          color={theme.heart}
          speed={2.5}
          distort={0.45}
          radius={1}
          emissive={theme.heart}
          emissiveIntensity={2.5}
          roughness={0}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

export default function Background3D({ step = 0 }) {
  const theme = themes[step] || themes[0];
  
  return (
    <div className="canvas-container">
      <Canvas 
        camera={{ position: [0, 0, 12], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <color attach="background" args={[theme.bg]} />
        
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={3} color={theme.light1} />
        <pointLight position={[-10, -10, -10]} intensity={2} color={theme.light2} />
        <MouseLight />

        {step === 'sky' ? <Birds count={30} /> : (
          <>
            <HeroHeart theme={theme} />
            <FloatingHearts theme={theme} />
            <HeartStream theme={theme} />
          </>
        )}
        
        <Stars radius={120} depth={60} count={7000} factor={4} saturation={1} fade speed={1.2} />
        <Sparkles count={200} scale={25} size={3} speed={0.4} opacity={0.5} color={theme.light2} />
        
        <EffectComposer multisampling={8}>
          <Bloom luminanceThreshold={0.2} intensity={theme.bloom} levels={8} mipmapBlur />
          <Noise opacity={0.02} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>

        <fog attach="fog" args={[theme.bg, 6, 22]} />
        <Rig />
      </Canvas>
    </div>
  );
}
