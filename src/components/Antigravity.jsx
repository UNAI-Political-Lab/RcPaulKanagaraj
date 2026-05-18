import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const AntigravityInner = ({
  particleCount = 150,
  particleColors = ["#FFFFFF", "#FF9933", "#FF6B00", "#FFD580", "#C8D8FF"],
  particleSizeRange = [1.5, 5],
  particleOpacityRange = [0.4, 0.9],
  gravityStrength = 0.015,
  attractionRadius = 180,
  repulsionOnClick = true,
  driftDirection = "up",
  driftSpeed = 0.3,
  glowPulseSpeed = 2.2,
  ringCount = 3,
  ringColor = "#FF9933",
  ringOpacity = 0.04,
  ringRotationSpeed = 0.002
}) => {
  const meshRef = useRef();
  const { viewport, pointer, camera } = useThree();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const [clicked, setClicked] = useState(false);

  // Track cursor position in world space
  const cursor = useRef(new THREE.Vector3(0, 0, 0));

  // Handle click repulsion
  useEffect(() => {
    const handleClick = () => {
      if (repulsionOnClick) {
        setClicked(true);
        setTimeout(() => setClicked(false), 500); // 500ms repulsion burst
      }
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [repulsionOnClick]);

  const particles = useMemo(() => {
    const temp = [];
    const width = viewport.width;
    const height = viewport.height;
    
    // Convert hex string to THREE.Color
    const colorObjects = particleColors.map(c => new THREE.Color(c));
    
    for (let i = 0; i < particleCount; i++) {
      // Determine if legal (60%) or political (40%)
      const isPolitical = Math.random() > 0.6;
      
      const size = isPolitical 
        ? particleSizeRange[0] + Math.random() * (particleSizeRange[1] - particleSizeRange[0]) * 1.5 
        : particleSizeRange[0] + Math.random() * (particleSizeRange[1] - particleSizeRange[0]) * 0.7;

      const x = (Math.random() - 0.5) * width;
      const y = (Math.random() - 0.5) * height;
      const z = (Math.random() - 0.5) * 10;
      
      const speed = driftSpeed * (0.5 + Math.random() * 0.5);
      const color = isPolitical 
        ? colorObjects[1 + Math.floor(Math.random() * 2)] // Saffron/amber
        : colorObjects[0]; // White

      temp.push({
        x, y, z,
        originalX: x, originalY: y, originalZ: z,
        vx: 0, vy: 0, vz: 0,
        size, speed, color, isPolitical,
        phase: Math.random() * Math.PI * 2
      });
    }
    return temp;
  }, [particleCount, particleColors, particleSizeRange, driftSpeed, viewport.width, viewport.height]);

  const colorArray = useMemo(() => {
    const array = new Float32Array(particleCount * 3);
    particles.forEach((p, i) => {
      p.color.toArray(array, i * 3);
    });
    return array;
  }, [particles, particleCount]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Update cursor position mapped to viewport
    cursor.current.x = (pointer.x * viewport.width) / 2;
    cursor.current.y = (pointer.y * viewport.height) / 2;

    const time = state.clock.getElapsedTime();
    const driftY = driftDirection === 'up' ? 1 : -1;

    particles.forEach((particle, i) => {
      // 1. Base Drift
      particle.y += particle.speed * driftY * gravityStrength;
      
      // Wrap around viewport
      if (particle.y > viewport.height / 2 + 5) particle.y = -viewport.height / 2 - 5;
      if (particle.y < -viewport.height / 2 - 5) particle.y = viewport.height / 2 + 5;

      // 2. Cursor Interaction (only for political particles or close ones)
      const dx = cursor.current.x - particle.x;
      const dy = cursor.current.y - particle.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Map attractionRadius (prop is in px-like units, scale to viewport)
      const scaledAttractionRadius = (attractionRadius / 1000) * viewport.width;

      if (particle.isPolitical) {
        if (clicked && dist < scaledAttractionRadius * 1.5) {
          // Repulsion scatter
          particle.vx -= (dx / dist) * 0.5;
          particle.vy -= (dy / dist) * 0.5;
        } else if (dist < scaledAttractionRadius) {
          // Attraction
          particle.vx += (dx / dist) * 0.01;
          particle.vy += (dy / dist) * 0.01;
        }
      }

      // Apply velocity and friction
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.95;
      particle.vy *= 0.95;

      // 3. Pulse effect for political
      let currentSize = particle.size;
      if (particle.isPolitical) {
        currentSize += Math.sin(time * glowPulseSpeed + particle.phase) * (particle.size * 0.3);
      }

      // Update dummy and instance
      dummy.position.set(particle.x, particle.y, particle.z);
      // Scale down particle sizes to fit Three.js viewport scale (~0.05 factor depending on camera)
      const s = currentSize * 0.04;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  // Render ghost rings
  const rings = Array.from({ length: ringCount }).map((_, i) => {
    const scale = viewport.width * (0.8 + i * 0.2);
    return (
      <mesh key={i} position={[0, 0, -5 - i]}>
        <ringGeometry args={[scale, scale + 0.05, 64]} />
        <meshBasicMaterial color={ringColor} transparent opacity={ringOpacity} side={THREE.DoubleSide} />
      </mesh>
    );
  });

  return (
    <>
      {rings}
      <instancedMesh ref={meshRef} args={[null, null, particleCount]}>
        <circleGeometry args={[1, 16]}>
          <instancedBufferAttribute attach="attributes-color" args={[colorArray, 3]} />
        </circleGeometry>
        <meshBasicMaterial vertexColors transparent opacity={particleOpacityRange[1]} />
      </instancedMesh>
    </>
  );
};

const Antigravity = ({ backgroundColor = "#0A0F1E", ...props }) => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: backgroundColor, zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <AntigravityInner {...props} />
      </Canvas>
    </div>
  );
};

export default Antigravity;
