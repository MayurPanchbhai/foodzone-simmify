import { useEffect, useState } from 'react';
import * as THREE from 'three';

/**
 * Creates a clean warm-linen placeholder CanvasTexture used briefly while the
 * remote Unsplash food photography finishes loading.
 */
export function createFallbackCanvasTexture(item) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 640);
  grad.addColorStop(0, '#F7F2EA');
  grad.addColorStop(1, '#EDE3D5');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 640);

  ctx.fillStyle = '#5A6B47';
  ctx.font = '600 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText((item?.category || 'FOODZONE').toUpperCase(), 256, 290);

  ctx.fillStyle = '#1E1814';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText(item?.shortName || item?.name || 'Special Dish', 256, 340);

  ctx.fillStyle = '#C45B38';
  ctx.font = '700 24px sans-serif';
  ctx.fillText(`₹${item?.price ?? ''}`, 256, 385);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an inline SVG fallback URL for DOM <img> elements if a network image ever fails.
 */
export function getFallbackImageDataUri(item) {
  const title = (item?.shortName || item?.name || 'FoodZone').replace(/&/g, '&amp;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="480" viewBox="0 0 600 480">
      <rect width="600" height="480" fill="#F3ECE2"/>
      <text x="300" y="220" text-anchor="middle" fill="#1E1814" font-family="Georgia, serif" font-size="28">${title}</text>
      <text x="300" y="260" text-anchor="middle" fill="#C45B38" font-family="sans-serif" font-size="20">₹${item?.price ?? ''}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Module-level cache so loaded Three.js textures survive React StrictMode & re-mounts
const textureCache = new Map();

/**
 * Resilient Three.js texture hook:
 * Fetches the remote Unsplash photo via CORS + ObjectURL (immune to non-CORS <img> cache conflicts)
 * and decodes into a crisp sRGB THREE.Texture while displaying a warm-linen placeholder until ready.
 */
export function useResilientTexture(item) {
  const [texture, setTexture] = useState(() => {
    if (item?.image && textureCache.has(item.image)) {
      return textureCache.get(item.image);
    }
    return createFallbackCanvasTexture(item);
  });

  useEffect(() => {
    const url = item?.image;
    if (!url) return;

    if (textureCache.has(url)) {
      setTexture(textureCache.get(url));
      return;
    }

    let cancelled = false;
    let objectUrl = null;

    (async () => {
      try {
        const res = await fetch(url, { mode: 'cors' });
        if (!res.ok) return;
        const blob = await res.blob();
        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          if (cancelled) {
            URL.revokeObjectURL(objectUrl);
            return;
          }
          const loaded = new THREE.Texture(img);
          loaded.colorSpace = THREE.SRGBColorSpace;
          loaded.minFilter = THREE.LinearFilter;
          loaded.magFilter = THREE.LinearFilter;
          loaded.generateMipmaps = false;
          loaded.needsUpdate = true;
          textureCache.set(url, loaded);
          setTexture(loaded);
          URL.revokeObjectURL(objectUrl);
        };
        img.onerror = () => {
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
        img.src = objectUrl;
      } catch {
        // Keep warm-linen fallback quietly if offline
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [item?.image]);

  return texture;
}
