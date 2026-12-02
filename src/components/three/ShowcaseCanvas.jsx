import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { MENU_ITEMS } from '../../data/menuItems';
import { FoodShaderPlane } from './FoodShaderPlane';

function ShowcaseStage({ progressRef, scrollVelocityRef, onSelectDish }) {
  const carouselRef = useRef();
  const count = MENU_ITEMS.length;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (carouselRef.current) {
      const targetRx = -state.pointer.y * 0.1;
      const targetRy = state.pointer.x * 0.14;
      carouselRef.current.rotation.x = THREE.MathUtils.lerp(carouselRef.current.rotation.x, targetRx, 0.08);
      carouselRef.current.rotation.y = THREE.MathUtils.lerp(carouselRef.current.rotation.y, targetRy, 0.08);
      carouselRef.current.position.y = Math.sin(t * 1.0) * 0.04;
    }
  });

  return (
    <>
      <ambientLight intensity={1.35} color="#FFFDF9" />
      <directionalLight position={[4, 6, 6]} intensity={0.95} color="#FFF8EE" />

      <group ref={carouselRef}>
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
      </group>

      <ContactShadows
        position={[0, -2.15, 0]}
        opacity={0.22}
        scale={9}
        blur={2.5}
        far={4}
        color="#3D2E24"
      />
    </>
  );
}

function ScrollCarouselCard({ item, index, total, progressRef, scrollVelocityRef, onSelectDish }) {
  const holderRef = useRef();
  const opacityRef = useRef(index === 0 ? 1 : 0.25);

  useFrame((state) => {
    const continuousIdx = progressRef.current * (total - 1);
    const offset = index - continuousIdx;
    const absOffset = Math.abs(offset);

    const targetX = offset * 2.65;
    const targetY = -absOffset * 0.35 + Math.sin(state.clock.elapsedTime * 1.25 + index) * 0.05;
    const targetZ = -absOffset * 1.8;
    const targetRotY = -offset * 0.4;
    const targetRotZ = -offset * 0.05;
    const targetScale = Math.max(0.62, 1.06 - absOffset * 0.24);

    if (holderRef.current) {
      holderRef.current.position.x = THREE.MathUtils.lerp(holderRef.current.position.x, targetX, 0.12);
      holderRef.current.position.y = THREE.MathUtils.lerp(holderRef.current.position.y, targetY, 0.12);
      holderRef.current.position.z = THREE.MathUtils.lerp(holderRef.current.position.z, targetZ, 0.12);
      holderRef.current.rotation.y = THREE.MathUtils.lerp(holderRef.current.rotation.y, targetRotY, 0.12);
      holderRef.current.rotation.z = THREE.MathUtils.lerp(holderRef.current.rotation.z, targetRotZ, 0.12);
      const s = THREE.MathUtils.lerp(holderRef.current.scale.x, targetScale, 0.12);
      holderRef.current.scale.setScalar(s);
    }

    const desiredOpacity = absOffset < 0.65 ? 1 : absOffset < 1.65 ? 0.38 : 0.0;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, desiredOpacity, 0.16);
  });

  return (
    <group ref={holderRef}>
      <FoodShaderPlane
        item={item}
        width={2.65}
        height={3.3}
        opacityRef={opacityRef}
        scrollVelocityRef={scrollVelocityRef}
        onClick={onSelectDish}
      />
    </group>
  );
}

export function ShowcaseCanvas({ progressRef, scrollVelocityRef, onSelectDish }) {
  return (
    <div className="w-full h-full">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5.5], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ShowcaseStage
          progressRef={progressRef}
          scrollVelocityRef={scrollVelocityRef}
          onSelectDish={onSelectDish}
        />
      </Canvas>
    </div>
  );
}
