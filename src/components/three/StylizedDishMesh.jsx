import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Custom procedural 3D culinary sculptures for each dish so every item has a
 * tactile Three.js 3D mesh beside its shader photo card—zero external .glb required.
 */
export function StylizedDishMesh({ type = 'chai', accent = '#f59e0b', scale = 1 }) {
  const rootRef = useRef();
  const steamRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * 0.55;
      rootRef.current.position.y = Math.sin(t * 1.8) * 0.1;
    }
    if (steamRef.current) {
      steamRef.current.rotation.y -= delta * 0.8;
      steamRef.current.position.y = 0.65 + Math.sin(t * 2.4) * 0.08;
    }
  });

  return (
    <group ref={rootRef} scale={scale}>
      {type === 'chai' && (
        <group>
          {/* Clay kulhad cup */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.42, 0.28, 0.78, 28]} />
            <meshStandardMaterial color="#b45309" roughness={0.82} metalness={0.05} />
          </mesh>
          {/* Spiced chai surface */}
          <mesh position={[0, 0.31, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.38, 28]} />
            <meshStandardMaterial color="#d97706" roughness={0.22} metalness={0.1} />
          </mesh>
          {/* Rising steam rings */}
          <group ref={steamRef} position={[0, 0.65, 0]}>
            <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
              <torusGeometry args={[0.2, 0.025, 12, 32]} />
              <meshStandardMaterial color="#fde68a" transparent opacity={0.55} emissive="#f59e0b" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[0.05, 0.22, 0]} rotation={[Math.PI / 2.2, -0.3, 0]}>
              <torusGeometry args={[0.14, 0.02, 12, 32]} />
              <meshStandardMaterial color="#fef3c7" transparent opacity={0.4} emissive="#fbbf24" emissiveIntensity={0.5} />
            </mesh>
          </group>
        </group>
      )}

      {type === 'pizza' && (
        <group rotation={[0.45, 0, 0.15]}>
          {/* Wood-fired golden crust */}
          <mesh>
            <cylinderGeometry args={[0.62, 0.64, 0.09, 32]} />
            <meshStandardMaterial color="#d97706" roughness={0.7} />
          </mesh>
          {/* Sauce & melted mozzarella layer */}
          <mesh position={[0, 0.055, 0]}>
            <cylinderGeometry args={[0.53, 0.53, 0.03, 32]} />
            <meshStandardMaterial color="#dc2626" roughness={0.4} />
          </mesh>
          {/* Mozzarella medallions & basil */}
          {[
            [0.2, 0.08, 0.18],
            [-0.22, 0.08, 0.15],
            [0.05, 0.08, -0.24],
            [-0.18, 0.08, -0.18],
            [0.24, 0.08, -0.1],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color={idx % 2 === 0 ? '#fef3c7' : '#16a34a'} roughness={0.35} />
            </mesh>
          ))}
        </group>
      )}

      {type === 'chowmein' && (
        <group>
          {/* Ceramic wok bowl */}
          <mesh position={[0, -0.15, 0]}>
            <sphereGeometry args={[0.52, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial color="#292524" roughness={0.3} metalness={0.4} side={THREE.DoubleSide} />
          </mesh>
          {/* Intertwined wok noodles */}
          <mesh position={[0, 0.04, 0]} rotation={[0.3, 0.2, 0]}>
            <torusKnotGeometry args={[0.24, 0.065, 64, 12, 2, 3]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.45} />
          </mesh>
          {/* Chopsticks */}
          <mesh position={[0.18, 0.24, 0.1]} rotation={[0.4, 0.2, -0.9]}>
            <cylinderGeometry args={[0.018, 0.01, 0.95, 10]} />
            <meshStandardMaterial color="#9a3412" roughness={0.5} />
          </mesh>
          <mesh position={[0.24, 0.2, 0.16]} rotation={[0.35, 0.25, -0.78]}>
            <cylinderGeometry args={[0.018, 0.01, 0.95, 10]} />
            <meshStandardMaterial color="#b45309" roughness={0.5} />
          </mesh>
        </group>
      )}

      {type === 'samosa' && (
        <group>
          {/* Brass serving plate */}
          <mesh position={[0, -0.28, 0]}>
            <cylinderGeometry args={[0.62, 0.54, 0.06, 32]} />
            <meshStandardMaterial color="#b45309" metalness={0.75} roughness={0.28} />
          </mesh>
          {/* Golden crisp samosa pyramids */}
          <mesh position={[-0.16, 0.05, 0.06]} rotation={[0.1, 0.4, 0.08]}>
            <coneGeometry args={[0.28, 0.56, 3]} />
            <meshStandardMaterial color="#eab308" roughness={0.55} />
          </mesh>
          <mesh position={[0.2, 0.02, -0.06]} rotation={[-0.08, -0.5, -0.1]}>
            <coneGeometry args={[0.25, 0.5, 3]} />
            <meshStandardMaterial color="#d97706" roughness={0.55} />
          </mesh>
        </group>
      )}

      {type === 'coffee' && (
        <group>
          {/* Matte stoneware cup */}
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.4, 0.34, 0.66, 28]} />
            <meshStandardMaterial color="#27272a" roughness={0.45} metalness={0.2} />
          </mesh>
          {/* Handle */}
          <mesh position={[0.43, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.16, 0.04, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#27272a" roughness={0.45} />
          </mesh>
          {/* Crema foam top */}
          <mesh position={[0, 0.28, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.37, 28]} />
            <meshStandardMaterial color="#c27838" roughness={0.3} />
          </mesh>
          {/* Orbiting coffee beans */}
          <group ref={steamRef} position={[0, 0.55, 0]}>
            <mesh position={[0.26, 0, 0]} rotation={[0.5, 0.2, 0.4]} scale={[1.3, 0.8, 0.9]}>
              <sphereGeometry args={[0.07, 14, 14]} />
              <meshStandardMaterial color="#451a03" roughness={0.4} />
            </mesh>
            <mesh position={[-0.24, 0.14, 0.12]} rotation={[0.2, 0.8, 0.3]} scale={[1.3, 0.8, 0.9]}>
              <sphereGeometry args={[0.065, 14, 14]} />
              <meshStandardMaterial color="#451a03" roughness={0.4} />
            </mesh>
          </group>
        </group>
      )}

      {type === 'juices' && (
        <group>
          {/* Frosted glass tumbler */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.28, 0.86, 28]} />
            <meshPhysicalMaterial
              color="#fed7aa"
              transmission={0.55}
              transparent
              opacity={0.78}
              roughness={0.12}
              ior={1.45}
            />
          </mesh>
          {/* Vibrant cold-pressed juice core */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.29, 0.24, 0.68, 28]} />
            <meshStandardMaterial color="#fb923c" emissive="#f97316" emissiveIntensity={0.28} roughness={0.2} />
          </mesh>
          {/* Citrus wheel garnish */}
          <mesh position={[0.28, 0.42, 0]} rotation={[0, 0, -0.45]}>
            <cylinderGeometry args={[0.2, 0.2, 0.04, 24]} />
            <meshStandardMaterial color="#facc15" roughness={0.35} />
          </mesh>
        </group>
      )}

      {/* Ambient halo ring under every sculpture */}
      <mesh position={[0, -0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.015, 12, 48]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.1} />
      </mesh>
    </group>
  );
}
