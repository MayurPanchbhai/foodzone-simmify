import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { MENU_ITEMS } from '../../data/menuItems';
import { FoodShaderPlane } from './FoodShaderPlane';
import { StylizedDishMesh } from './StylizedDishMesh';

function ShowcaseStage({ activeIndex, progressRef, scrollVelocityRef, onSelectDish }) {
  const carouselRef = useRef();
  const haloRef = useRef();
  const count = MENU_ITEMS.length;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const progress = progressRef.current; // 0..1 across all 6 dishes
    const continuousIdx = progress * (count - 1);

    if (carouselRef.current) {
      // Smoothly tilt entire stage with pointer
      const targetRx = -state.pointer.y * 0.14;
      const targetRy = state.pointer.x * 0.18;
      carouselRef.current.rotation.x = THREE.MathUtils.lerp(carouselRef.current.rotation.x, targetRx, 0.08);
      carouselRef.current.rotation.y = THREE.MathUtils.lerp(carouselRef.current.rotation.y, targetRy, 0.08);
      carouselRef.current.position.y = Math.sin(t * 1.1) * 0.06;
    }

    if (haloRef.current) {
      haloRef.current.rotation.z += delta * 0.25;
      haloRef.current.rotation.y = continuousIdx * 0.45;
    }
  });

  const activeItem = MENU_ITEMS[activeIndex] || MENU_ITEMS[0];

  return (
    <>
      <ambientLight intensity={0.8} color="#fff7ed" />
      <pointLight position={[4, 4, 5]} intensity={2.6} color={activeItem.accent} />
      <pointLight position={[-4, -2, 4]} intensity={1.5} color="#fbbf24" />
      <spotLight position={[0, 6, 4]} angle={0.45} penumbra={0.8} intensity={2.2} color="#fde68a" />

      <Sparkles
        count={55}
        scale={[7, 5, 4]}
        size={2.1}
        speed={0.4}
        opacity={0.5}
        color={activeItem.accent}
      />

      <group ref={carouselRef}>
        {/* Ambient brass halo behind active showcase */}
        <mesh ref={haloRef} position={[0, 0, -1.3]}>
          <torusGeometry args={[2.15, 0.018, 16, 80]} />
          <meshStandardMaterial
            color={activeItem.accent}
            emissive={activeItem.accent}
            emissiveIntensity={0.85}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Scroll-interpolated carousel of all 6 shader cards */}
        {MENU_ITEMS.map((item, idx) => (
          <ScrollCarouselCard
            key={item.id}
            item={item}
            index={idx}
            total={count}
            progressRef={progressRef}
            scrollVelocityRef={scrollVelocityRef}
            onSelectDish={onSelectDish}
          />
        ))}

        {/* Bespoke procedural 3D dish sculpture orbiting to the lower-right */}
        <Float speed={2.1} rotationIntensity={0.3} floatIntensity={0.35} position={[1.45, -0.85, 0.95]}>
          <StylizedDishMesh
            key={activeItem.id}
            type={activeItem.meshType}
            accent={activeItem.accent}
            scale={0.78}
          />
        </Float>
      </group>
    </>
  );
}

function ScrollCarouselCard({ item, index, total, progressRef, scrollVelocityRef, onSelectDish }) {
  const holderRef = useRef();
  const opacityRef = useRef(index === 0 ? 1 : 0.18);

  useFrame((state) => {
    const continuousIdx = progressRef.current * (total - 1);
    const offset = index - continuousIdx; // 0 when active, -1 prev, +1 next
    const absOffset = Math.abs(offset);

    // Smooth curved 3D arc & depth transition as user scrolls up/down
    const targetX = offset * 2.55;
    const targetY = -absOffset * 0.45 + Math.sin(state.clock.elapsedTime * 1.4 + index) * 0.07;
    const targetZ = -absOffset * 1.9;
    const targetRotY = -offset * 0.48;
    const targetRotZ = -offset * 0.08;
    const targetScale = Math.max(0.58, 1.06 - absOffset * 0.26);

    if (holderRef.current) {
      holderRef.current.position.x = THREE.MathUtils.lerp(holderRef.current.position.x, targetX, 0.12);
      holderRef.current.position.y = THREE.MathUtils.lerp(holderRef.current.position.y, targetY, 0.12);
      holderRef.current.position.z = THREE.MathUtils.lerp(holderRef.current.position.z, targetZ, 0.12);
      holderRef.current.rotation.y = THREE.MathUtils.lerp(holderRef.current.rotation.y, targetRotY, 0.12);
      holderRef.current.rotation.z = THREE.MathUtils.lerp(holderRef.current.rotation.z, targetRotZ, 0.12);
      const s = THREE.MathUtils.lerp(holderRef.current.scale.x, targetScale, 0.12);
      holderRef.current.scale.setScalar(s);
    }

    const desiredOpacity = absOffset < 0.65 ? 1 : absOffset < 1.65 ? 0.34 : 0.0;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, desiredOpacity, 0.16);
  });

  return (
    <group ref={holderRef}>
      <FoodShaderPlane
        item={item}
        width={2.55}
        height={3.2}
        opacityRef={opacityRef}
        scrollVelocityRef={scrollVelocityRef}
        onClick={onSelectDish}
      />
    </group>
  );
}

export function ShowcaseCanvas({ activeIndex, progressRef, scrollVelocityRef, onSelectDish }) {
  return (
    <div className="w-full h-full">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ShowcaseStage
          activeIndex={activeIndex}
          progressRef={progressRef}
          scrollVelocityRef={scrollVelocityRef}
          onSelectDish={onSelectDish}
        />
      </Canvas>
    </div>
  );
}
