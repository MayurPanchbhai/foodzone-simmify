import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { MENU_ITEMS } from '../../data/menuItems';
import { FoodShaderPlane } from './FoodShaderPlane';

function HeroPhotoGallery({ scrollYRef, onSelectDish }) {
  const clusterRef = useRef();
  const scrollVelocityRef = useRef(0);
  const lastScroll = useRef(0);

  // Chai, Wood-Fired Pizza, Samosa, Coffee
  const featured = [MENU_ITEMS[0], MENU_ITEMS[1], MENU_ITEMS[3], MENU_ITEMS[4]];

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const scrollY = scrollYRef.current;
    scrollVelocityRef.current = THREE.MathUtils.lerp(
      scrollVelocityRef.current,
      (scrollY - lastScroll.current) * 0.03,
      0.18
    );
    lastScroll.current = scrollY;

    if (clusterRef.current) {
      const targetRotY = state.pointer.x * 0.16 + scrollY * 0.0009;
      const targetRotX = -state.pointer.y * 0.1 + Math.min(scrollY * 0.0004, 0.25);
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(clusterRef.current.rotation.y, targetRotY, 0.06);
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(clusterRef.current.rotation.x, targetRotX, 0.06);
      clusterRef.current.position.y = Math.sin(t * 0.8) * 0.05 - scrollY * 0.0012;
    }
  });

  const layouts = [
    { pos: [-1.32, 0.72, 0.35], rot: [0.03, 0.1, -0.03] },
    { pos: [1.35, 0.56, 0.65], rot: [0.02, -0.12, 0.025] },
    { pos: [-1.22, -1.18, -0.1], rot: [-0.02, 0.08, 0.02] },
    { pos: [1.32, -1.06, 0.25], rot: [-0.03, -0.09, -0.02] },
  ];

  return (
    <>
      <ambientLight intensity={1.3} color="#FFFDF9" />
      <directionalLight position={[4, 6, 5]} intensity={0.9} color="#FFF8EE" />

      <group ref={clusterRef} position={[0, 0.12, 0]}>
        {featured.map((item, idx) => (
          <Float
            key={item.id}
            speed={1.2 + idx * 0.18}
            rotationIntensity={0.14}
            floatIntensity={0.28}
            position={layouts[idx].pos}
            rotation={layouts[idx].rot}
          >
            <FoodShaderPlane
              item={item}
              width={1.74}
              height={2.15}
              scrollVelocityRef={scrollVelocityRef}
              onClick={onSelectDish}
            />
          </Float>
        ))}
      </group>

      <ContactShadows
        position={[0, -2.55, 0]}
        opacity={0.22}
        scale={9}
        blur={2.4}
        far={4}
        color="#3D2E24"
      />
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
        <HeroPhotoGallery scrollYRef={scrollYRef} onSelectDish={onSelectDish} />
      </Canvas>
    </div>
  );
}
