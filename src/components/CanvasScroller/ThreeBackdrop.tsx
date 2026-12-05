"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface ThreeBackdropProps {
  scrollProgress: MotionValue<number>;
}

// Keep the entire scroll stage in signature Mirchi Chaats golden-yellow with warm 3D bokeh & spice sparkles
const PALETTE_STOPS = [
  { t: 0.0, bg: "#E0AE34", p1: "#FFF3B0", p2: "#DC2626", p3: "#FEF08A" },
  { t: 0.5, bg: "#E0AE34", p1: "#FFE066", p2: "#EA580C", p3: "#FFF8DC" },
  { t: 1.0, bg: "#E0AE34", p1: "#FFF3B0", p2: "#DC2626", p3: "#FEF08A" },
];

function lerpPalette(t: number) {
  const clamped = Math.max(0, Math.min(1, t));
  let a = PALETTE_STOPS[0];
  let b = PALETTE_STOPS[PALETTE_STOPS.length - 1];
  for (let i = 0; i < PALETTE_STOPS.length - 1; i++) {
    if (clamped >= PALETTE_STOPS[i].t && clamped <= PALETTE_STOPS[i + 1].t) {
      a = PALETTE_STOPS[i];
      b = PALETTE_STOPS[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, b.t - a.t);
  const local = (clamped - a.t) / span;
  return {
    bg: new THREE.Color(a.bg).lerp(new THREE.Color(b.bg), local),
    p1: new THREE.Color(a.p1).lerp(new THREE.Color(b.p1), local),
    p2: new THREE.Color(a.p2).lerp(new THREE.Color(b.p2), local),
    p3: new THREE.Color(a.p3).lerp(new THREE.Color(b.p3), local),
  };
}

function createBokehTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.3, "rgba(255,255,255,0.65)");
  grad.addColorStop(0.7, "rgba(255,255,255,0.15)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export const ThreeBackdrop: React.FC<ThreeBackdropProps> = ({ scrollProgress }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useMotionValueEvent(scrollProgress, "change", (v) => {
    progressRef.current = v;
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const initialBg = new THREE.Color(PALETTE_STOPS[0].bg);
    scene.background = initialBg;
    scene.fog = new THREE.FogExp2(PALETTE_STOPS[0].bg, 0.045);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const spriteTex = createBokehTexture();

    // Layer 1: 160 Golden/Ambient 3D Bokeh Spheres
    const count = 160;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const baseSeeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      baseSeeds[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.95,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Layer 2: 45 Crisp Accent Spice/Sparkle Particles in closer Z-depth
    const accentCount = 45;
    const accPos = new Float32Array(accentCount * 3);
    const accCol = new Float32Array(accentCount * 3);
    for (let i = 0; i < accentCount; i++) {
      accPos[i * 3] = (Math.random() - 0.5) * 12;
      accPos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      accPos[i * 3 + 2] = 2 + Math.random() * 5;
    }
    const accGeo = new THREE.BufferGeometry();
    accGeo.setAttribute("position", new THREE.BufferAttribute(accPos, 3));
    accGeo.setAttribute("color", new THREE.BufferAttribute(accCol, 3));

    const accMat = new THREE.PointsMaterial({
      size: 0.45,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const accentPoints = new THREE.Points(accGeo, accMat);
    scene.add(accentPoints);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const s = progressRef.current;

      // Smoothly transition Three.js scene background & particle colors with scroll
      const pal = lerpPalette(s);
      scene.background = pal.bg;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(pal.bg);
      }

      const colAttr = geo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const c = i % 3 === 0 ? pal.p1 : i % 3 === 1 ? pal.p2 : pal.p3;
        colAttr.setXYZ(i, c.r, c.g, c.b);
      }
      colAttr.needsUpdate = true;

      const accColAttr = accGeo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < accentCount; i++) {
        const c = i % 2 === 0 ? pal.p1 : pal.p2;
        accColAttr.setXYZ(i, c.r, c.g, c.b);
      }
      accColAttr.needsUpdate = true;

      // 3D Orbit & Parallax driven by both time and scroll
      points.rotation.y = elapsed * 0.06 + s * Math.PI * 1.4;
      points.rotation.x = Math.sin(elapsed * 0.15) * 0.08 + s * 0.35;
      points.position.y = Math.sin(elapsed * 0.25) * 0.4;

      accentPoints.rotation.y = -elapsed * 0.09 + s * Math.PI * 2.0;
      accentPoints.position.y = Math.cos(elapsed * 0.3) * 0.5;

      camera.position.z = 12 - Math.sin(s * Math.PI) * 1.6;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      geo.dispose();
      mat.dispose();
      accGeo.dispose();
      accMat.dispose();
      spriteTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0 md:hidden pointer-events-none" />;
};
