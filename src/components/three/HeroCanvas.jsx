import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { MENU_ITEMS } from '../../data/menuItems';
import { FoodShaderPlane } from './FoodShaderPlane';

function HeroOrbitScene({ scrollYRef, onSelectDish }) {
  const clusterRef = useRef();
  const ringRef = useRef();
  const scrollVelocityRef = useRef(0);
  const lastScroll = useRef(0);

  const featured = [MENU_ITEMS[0], MENU_ITEMS[1], MENU_ITEMS[3], MENU_ITEMS[4]];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollY = scrollYRef.current;
    scrollVelocityRef.current = THREE.MathUtils.lerp(
      scrollVelocityRef.current,
      (scrollY - lastScroll.current) * 0.04,
      0.2
    );
    lastScroll.current = scrollY;

    if (clusterRef.current) {
      const targetRotY = state.pointer.x * 0.25 + scrollY * 0.0014;
      const targetRotX = -state.pointer.y * 0.14 + Math.min(scrollY * 0.0005, 0.35);
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(clusterRef.current.rotation.y, targetRotY, 0.06);
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(clusterRef.current.rotation.x, targetRotX, 0.06);
      clusterRef.current.position.y = Math.sin(t * 0.8) * 0.08 - scrollY * 0.0015;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.08;
    }
  });

  const positions = [
    [-1.45, 0.55, 0.4],
    [1.45, 0.35, 0.75],
    [-1.15, -1.25, -0.35],
    [1.35, -1.15, 0.1],
  ];

  return (
    <>
      <ambientLight intensity={0.75} color="#fff3e0" />
      <pointLight position={[4, 5, 6]} intensity={2.4} color="#fbbf24" />
      <pointLight position={[-5, -3, 4]} intensity={1.6} color="#ea580c" />

      <Sparkles
        count={65}
        scale={[9, 6, 5]}
        size={2.2}
        speed={0.35}
        opacity={0.55}
        color="#fbbf24"
      />

      <group ref={clusterRef} position={[0, 0.1, 0]}>
        {/* Brass orbital halo */}
        <mesh ref={ringRef} position={[0, -0.1, -0.4]}>
          <torusGeometry args={[2.55, 0.018, 16, 96]} />
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.9} metalness={0.8} roughness={0.2} />
        </mesh>

        {featured.map((item, idx) => (
          <Float
            key={item.id}
            speed={1.4 + idx * 0.22}
            rotationIntensity={0.25}
            floatIntensity={0.45}
            position={positions[idx]}
          >
            <FoodShaderPlane
              item={item}
              width={1.68}
              height={2.1}
              scrollVelocityRef={scrollVelocityRef}
              onClick={onSelectDish}
            />
          </Float>
        ))}
      </group>
    </>
  );
}

export function HeroCanvas({ onSelectDish }) {
  const scrollYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="w-full h-full min-h-[420px]">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <HeroOrbitScene scrollYRef={scrollYRef} onSelectDish={onSelectDish} />
      </Canvas>
    </div>
  );
}
