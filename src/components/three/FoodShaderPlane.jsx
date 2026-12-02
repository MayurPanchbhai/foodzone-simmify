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
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gentle organic heat-shimmer & scroll-reactive wave
    float wave = sin(pos.x * 2.6 + uTime * 2.1) * cos(pos.y * 2.2 + uTime * 1.6);
    float intensity = 0.025 + uHover * 0.055 + min(abs(uScrollVelocity) * 0.06, 0.09);
    pos.z += wave * intensity;

    // Subtle pointer bulge
    float dist = distance(uv, vec2(0.5) + uPointer * 0.18);
    pos.z += smoothstep(0.65, 0.0, dist) * (0.04 * uHover);

    vElevation = pos.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uPlaneAspect;
  uniform float uTexAspect;
  uniform vec2 uPointer;
  uniform vec3 uAccent;

  varying vec2 vUv;
  varying float vElevation;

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
    // Rounded card SDF mask
    vec2 centered = vUv - 0.5;
    float d = sdRoundedBox(centered, vec2(0.492, 0.492), 0.065);
    float alphaMask = 1.0 - smoothstep(-0.006, 0.006, d);
    if (alphaMask < 0.01) discard;

    // Subtle internal parallax zoom on hover
    vec2 zoomedUv = (vUv - 0.5) * (1.0 - 0.055 * uHover) + 0.5;
    zoomedUv -= uPointer * (0.032 * (0.4 + uHover));
    vec2 uv = coverUv(clamp(zoomedUv, 0.02, 0.98), uPlaneAspect, uTexAspect);

    vec4 texColor = texture2D(uTexture, uv);

    // Subtle warm culinary grading + vignette
    float vig = smoothstep(0.78, 0.2, length(centered));
    vec3 color = texColor.rgb * mix(0.84, 1.08, vig);
    color += uAccent * (vElevation * 0.45);

    // Specular sheen sweep
    float sheen = smoothstep(0.18, 0.0, abs((vUv.x - vUv.y * 0.6) - (fract(uTime * 0.16) * 2.4 - 0.7)));
    color += vec3(1.0, 0.88, 0.68) * sheen * (0.04 + 0.14 * uHover);

    // Warm glowing rim border
    float border = smoothstep(0.018, 0.0, abs(d + 0.008));
    color = mix(color, uAccent * 1.25, border * (0.35 + 0.45 * uHover));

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
  const backplateMatRef = useRef();
  const [hovered, setHovered] = useState(false);
  const pointerTarget = useRef(new THREE.Vector2(0, 0));
  const texture = useResilientTexture(item);

  const accentColor = useMemo(() => new THREE.Color(item?.accent || '#f59e0b'), [item?.accent]);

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
      uAccent: { value: accentColor },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const targetOpacity = opacityRef ? opacityRef.current : opacity;
    uniforms.uTexture.value = texture;
    uniforms.uAccent.value.lerp(accentColor, 0.12);
    uniforms.uTime.value += delta;
    uniforms.uHover.value = THREE.MathUtils.lerp(uniforms.uHover.value, hovered ? 1 : 0, 0.1);
    uniforms.uOpacity.value = THREE.MathUtils.lerp(uniforms.uOpacity.value, targetOpacity, 0.16);

    if (backplateMatRef.current) {
      backplateMatRef.current.opacity = uniforms.uOpacity.value * 0.92;
    }

    if (scrollVelocityRef) {
      uniforms.uScrollVelocity.value = THREE.MathUtils.lerp(
        uniforms.uScrollVelocity.value,
        scrollVelocityRef.current,
        0.15
      );
    }

    const img = texture?.image;
    if (img && img.width && img.height) {
      uniforms.uTexAspect.value = img.width / img.height;
    }

    uniforms.uPointer.value.lerp(pointerTarget.current, 0.12);

    if (groupRef.current && interactive) {
      const targetRx = -pointerTarget.current.y * (hovered ? 0.24 : 0.1);
      const targetRy = pointerTarget.current.x * (hovered ? 0.28 : 0.12);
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
      {/* Front shader image plane */}
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[width, height, 32, 32]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={opacity > 0.85}
        />
      </mesh>

      {/* Crafted obsidian backing plate for genuine 3D card depth */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[width * 0.96, height * 0.96, 0.04]} />
        <meshStandardMaterial
          ref={backplateMatRef}
          color="#17100c"
          metalness={0.55}
          roughness={0.35}
          transparent
          opacity={0.92}
        />
      </mesh>
    </group>
  );
}
