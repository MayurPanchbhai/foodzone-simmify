import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';

/**
 * Creates a stylized warm dark procedural canvas texture used immediately
 * while the remote Unsplash photo loads (or if the user is offline).
 */
export function createFallbackCanvasTexture(item) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Deep espresso-to-amber radial backdrop
  const grad = ctx.createLinearGradient(0, 0, 512, 640);
  grad.addColorStop(0, '#1c110b');
  grad.addColorStop(0.55, '#2c1810');
  grad.addColorStop(1, '#120a07');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 640);

  // Glowing culinary aura
  const glow = ctx.createRadialGradient(256, 260, 20, 256, 260, 210);
  glow.addColorStop(0, item?.accent || '#f59e0b');
  glow.addColorStop(0.45, 'rgba(217, 119, 6, 0.25)');
  glow.addColorStop(1, 'rgba(13, 9, 7, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 640);

  // Minimalist geometric plate rings
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 260, 130, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(256, 260, 155, 0, Math.PI * 2);
  ctx.stroke();

  // Dish typography
  ctx.fillStyle = '#fde68a';
  ctx.font = '600 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText((item?.category || 'FOODZONE').toUpperCase(), 256, 460);

  ctx.fillStyle = '#f7efe6';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText(item?.shortName || item?.name || 'Special Dish', 256, 510);

  ctx.fillStyle = '#f59e0b';
  ctx.font = '700 26px sans-serif';
  ctx.fillText(`₹${item?.price ?? ''}`, 256, 558);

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
  const accent = item?.accent || '#f59e0b';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="480" viewBox="0 0 600 480">
      <defs>
        <radialGradient id="g" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#140c08" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="600" height="480" fill="#140c08"/>
      <rect width="600" height="480" fill="url(#g)"/>
      <circle cx="300" cy="210" r="90" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
      <text x="300" y="350" text-anchor="middle" fill="#f7efe6" font-family="Georgia, serif" font-size="30">${title}</text>
      <text x="300" y="388" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="20">₹${item?.price ?? ''}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/**
 * Resilient Three.js texture hook:
 * Returns a procedural CanvasTexture synchronously on frame 0 so R3F never
 * suspends or crashes, then loads the Unsplash texture with CORS enabled
 * and swaps cleanly when ready.
 */
export function useResilientTexture(item) {
  const fallbackTexture = useMemo(() => createFallbackCanvasTexture(item), [item]);
  const [texture, setTexture] = useState(fallbackTexture);

  useEffect(() => {
    setTexture(fallbackTexture);
    if (!item?.image) return;

    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    loader.load(
      item.image,
      (loaded) => {
        if (cancelled) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.anisotropy = 4;
        loaded.needsUpdate = true;
        setTexture(loaded);
      },
      undefined,
      () => {
        // Keep procedural fallback texture quietly on error
      }
    );

    return () => {
      cancelled = true;
    };
  }, [item?.image, fallbackTexture]);

  useEffect(() => {
    return () => {
      fallbackTexture.dispose();
    };
  }, [fallbackTexture]);

  return texture;
}
