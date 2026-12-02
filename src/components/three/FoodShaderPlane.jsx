import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useResilientTexture } from '../../utils/textureFallback';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform float uScrollVelocity;
  uniform vec2 uPointer;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gentle organic tilt/float ripple on scroll or hover without distorting the dish
    float wave = sin(pos.x * 1.8 + uTime * 1.6) * cos(pos.y * 1.5 + uTime * 1.3);
    float intensity = 0.012 + uHover * 0.025 + min(abs(uScrollVelocity) * 0.035, 0.045);
    pos.z += wave * intensity;

    float dist = distance(uv, vec2(0.5) + uPointer * 0.16);
    pos.z += smoothstep(0.65, 0.0, dist) * (0.025 * uHover);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uPlaneAspect;
  uniform float uTexAspect;
  uniform vec2 uPointer;

  varying vec2 vUv;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  vec2 coverUv(vec2 uv, float planeAspect, float texAspect) {
    vec2 s = vec2(1.0);
    if (planeAspect > texAspect) {
      s.y = texAspect / planeAspect;
    } else {
      s.x = planeAspect / texAspect;
    }
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float d = sdRoundedBox(centered, vec2(0.492, 0.492), 0.065);
    float alphaMask = 1.0 - smoothstep(-0.005, 0.005, d);
    if (alphaMask < 0.01) discard;

    // Subtle zoom & pointer parallax inside the rounded frame
    vec2 zoomedUv = (vUv - 0.5) * (1.0 - 0.045 * uHover) + 0.5;
    zoomedUv -= uPointer * (0.022 * (0.35 + uHover));
    vec2 uv = coverUv(clamp(zoomedUv, 0.015, 0.985), uPlaneAspect, uTexAspect);

    // Pure natural photographic colors without heavy color/neon overlays
    vec4 texColor = texture2D(uTexture, uv);
    vec3 color = texColor.rgb;

    // Subtle soft cafe-linen border edge
    float border = smoothstep(0.012, 0.0, abs(d + 0.006));
    color = mix(color, vec3(0.92, 0.89, 0.84), border * 0.65);

    gl_FragColor = vec4(color, alphaMask * uOpacity);
  }
`;

export function FoodShaderPlane({
  item,
  width = 2.5,
  height = 3.1,
  opacity = 1,
  opacityRef,
  scrollVelocityRef,
  interactive = true,
  onClick,
}) {
  const groupRef = useRef();
  const materialRef = useRef();
  const backplateMatRef = useRef();
  const [hovered, setHovered] = useState(false);
  const pointerTarget = useRef(new THREE.Vector2(0, 0));
  const texture = useResilientTexture(item);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uOpacity: { value: opacityRef ? opacityRef.current : opacity },
      uScrollVelocity: { value: 0 },
      uPlaneAspect: { value: width / height },
      uTexAspect: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const targetOpacity = opacityRef ? opacityRef.current : opacity;
    const activeUniforms = materialRef.current?.uniforms || uniforms;
    activeUniforms.uTexture.value = texture;
    activeUniforms.uTime.value += delta;
    activeUniforms.uHover.value = THREE.MathUtils.lerp(activeUniforms.uHover.value, hovered ? 1 : 0, 0.1);
    activeUniforms.uOpacity.value = THREE.MathUtils.lerp(activeUniforms.uOpacity.value, targetOpacity, 0.16);

    if (backplateMatRef.current) {
      backplateMatRef.current.opacity = activeUniforms.uOpacity.value * 0.96;
    }

    if (scrollVelocityRef) {
      activeUniforms.uScrollVelocity.value = THREE.MathUtils.lerp(
        activeUniforms.uScrollVelocity.value,
        scrollVelocityRef.current,
        0.15
      );
    }

    const img = texture?.image;
    if (img && img.width && img.height) {
      activeUniforms.uTexAspect.value = img.width / img.height;
    }

    activeUniforms.uPointer.value.lerp(pointerTarget.current, 0.12);

    if (groupRef.current && interactive) {
      const targetRx = -pointerTarget.current.y * (hovered ? 0.2 : 0.08);
      const targetRy = pointerTarget.current.x * (hovered ? 0.24 : 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRx, 0.08);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRy, 0.08);
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        if (!interactive) return;
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = onClick ? 'pointer' : 'grab';
      }}
      onPointerMove={(e) => {
        if (!interactive || !e.uv) return;
        pointerTarget.current.set(e.uv.x - 0.5, e.uv.y - 0.5);
      }}
      onPointerOut={() => {
        setHovered(false);
        pointerTarget.current.set(0, 0);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick(item);
        }
      }}
    >
      {/* Front realistic photography shader plane */}
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[width, height, 28, 28]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          toneMapped={false}
          depthWrite={opacity > 0.85}
        />
      </mesh>

      {/* Clean warm-linen card backing for subtle 3D depth */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[width * 0.96, height * 0.96, 0.035]} />
        <meshStandardMaterial
          ref={backplateMatRef}
          color="#EAE0D2"
          metalness={0.05}
          roughness={0.85}
          transparent
          opacity={0.96}
        />
      </mesh>
    </group>
  );
}
