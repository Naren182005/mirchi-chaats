"use client";

import React, { useEffect, useRef, useState, useCallback, createContext, useContext } from "react";
import { useScroll, useMotionValueEvent, useSpring, MotionValue } from "framer-motion";
import { ThreeBackdrop } from "./ThreeBackdrop";

interface ScrollyContextType {
  scrollYProgress: MotionValue<number>;
}

const ScrollyContext = createContext<ScrollyContextType | null>(null);

export const useScrolly = () => {
  const ctx = useContext(ScrollyContext);
  return ctx;
};

interface ScrollyCanvasProps {
  totalFrames?: number;
  startFrame?: number;
  framePaths?: string[];
  onProgressUpdate?: (progress: number) => void;
  onLoadingProgress?: (loaded: number, total: number) => void;
  children?: React.ReactNode | ((scrollYProgress: MotionValue<number>) => React.ReactNode);
}

export const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({
  totalFrames: propTotalFrames = 68,
  startFrame = 22,
  framePaths,
  onProgressUpdate,
  onLoadingProgress,
  children,
}) => {
  const totalFrames = framePaths && framePaths.length > 0 ? framePaths.length : propTotalFrames;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const featherCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const animationFrameIdRef = useRef<number | null>(null);
  const [isFirstFrameLoaded, setIsFirstFrameLoaded] = useState(false);

  // Framer Motion scroll tracking over the 400vh container
  const { scrollYProgress: rawScrollProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth cinematic spring damping so rapid wheel ticks glide through every food frame
  const smoothProgress = useSpring(rawScrollProgress, {
    stiffness: 75,
    damping: 28,
    mass: 0.25,
    restDelta: 0.0001,
  });

  // Render a specific frame with object-fit: cover math on desktop, and feathered 3D blend on mobile
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Clamp index
    const clampedIndex = Math.max(0, Math.min(frameIndex, totalFrames - 1));
    const img = imagesRef.current[clampedIndex];

    if (!img || !img.complete || img.naturalWidth === 0) {
      // If current frame isn't loaded yet, find closest loaded frame to prevent blank screen
      let fallbackImg: HTMLImageElement | null = null;
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = imagesRef.current[clampedIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          fallbackImg = prev;
          break;
        }
        const next = imagesRef.current[clampedIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          fallbackImg = next;
          break;
        }
      }
      if (fallbackImg) {
        drawImageCover(ctx, canvas, fallbackImg);
      }
      return;
    }

    drawImageCover(ctx, canvas, img);
  }, [totalFrames]);

  // Object-fit: cover calculation helper
  const drawImageCover = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    img: HTMLImageElement
  ) => {
    const w = canvas.width;
    const h = canvas.height;
    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;

    if (imgW === 0 || imgH === 0) return;

    const imgAspect = imgW / imgH;
    const canvasAspect = w / h;

    let renderW = w;
    let renderH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect < 1.1) {
      // Portrait / Mobile view: Clear canvas so the Three.js 3D WebGL scene behind shines through,
      // then draw the 16:9 frame with a smooth feathered top/bottom alpha mask (zero hard rectangle seam!)
      ctx.clearRect(0, 0, w, h);

      renderW = w;
      renderH = Math.round(w / imgAspect);
      offsetX = 0;
      offsetY = Math.round((h - renderH) / 2);

      if (!featherCanvasRef.current) {
        featherCanvasRef.current = document.createElement("canvas");
      }
      const fc = featherCanvasRef.current;
      if (fc.width !== renderW || fc.height !== renderH) {
        fc.width = renderW;
        fc.height = renderH;
      }
      const fctx = fc.getContext("2d");
      if (fctx) {
        fctx.clearRect(0, 0, renderW, renderH);
        fctx.globalCompositeOperation = "source-over";
        fctx.drawImage(img, 0, 0, imgW, imgH, 0, 0, renderW, renderH);

        // Soft vertical feather mask on top & bottom 14% so it melts into the Three.js 3D world
        fctx.globalCompositeOperation = "destination-in";
        const maskGrad = fctx.createLinearGradient(0, 0, 0, renderH);
        maskGrad.addColorStop(0, "rgba(0,0,0,0)");
        maskGrad.addColorStop(0.14, "rgba(0,0,0,1)");
        maskGrad.addColorStop(0.86, "rgba(0,0,0,1)");
        maskGrad.addColorStop(1, "rgba(0,0,0,0)");
        fctx.fillStyle = maskGrad;
        fctx.fillRect(0, 0, renderW, renderH);
        fctx.globalCompositeOperation = "source-over";

        ctx.drawImage(fc, offsetX, offsetY);
      } else {
        ctx.drawImage(img, 0, 0, imgW, imgH, offsetX, offsetY, renderW, renderH);
      }
      return;
    } else if (canvasAspect > imgAspect) {
      // Landscape wider than image: scale to canvas width
      renderW = w;
      renderH = w / imgAspect;
      offsetY = (h - renderH) / 2;
    } else {
      // Landscape taller than image: scale to canvas height
      renderH = h;
      renderW = h * imgAspect;
      offsetX = (w - renderW) / 2;
    }

    if (renderW < w || renderH < h || offsetX > 0 || offsetY > 0) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }

    ctx.drawImage(img, 0, 0, imgW, imgH, offsetX, offsetY, renderW, renderH);
  };

  // Resize canvas with devicePixelRatio scaling
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }
    }

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // Preload and asynchronously GPU-decode all 51 brand images into memory for zero frame drops
  useEffect(() => {
    imagesRef.current = new Array(totalFrames).fill(null);
    let loadedCounter = 0;

    const getFramePath = (index: number) => {
      if (framePaths && framePaths.length > 0) {
        return framePaths[index];
      }
      const padded = String(index + startFrame).padStart(4, "0");
      return `/sequence/frame_${padded}.png`;
    };

    // Helper to decode image off main thread to prevent scrolling jank
    const safeDecodeAndStore = async (img: HTMLImageElement, index: number) => {
      try {
        if ("decode" in img) {
          await img.decode();
        }
      } catch {
        // Fallback silently if browser rejects decode promise
      }
      imagesRef.current[index] = img;
      loadedCounter++;
      onLoadingProgress?.(loadedCounter, totalFrames);

      if (index === 0) {
        setIsFirstFrameLoaded(true);
        handleResize();
        renderFrame(0);
      } else if (currentFrameRef.current === index) {
        renderFrame(index);
      }
    };

    // Priority load: frame 0 first for instant paint
    const firstImg = new Image();
    firstImg.src = getFramePath(0);
    firstImg.onload = () => {
      safeDecodeAndStore(firstImg, 0);

      // Concurrently load remaining 50 frames with decode caching
      for (let i = 1; i < totalFrames; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
          safeDecodeAndStore(img, i);
        };
      }
    };

    firstImg.onerror = () => {
      console.error("Failed to load initial frame:", getFramePath(0));
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [totalFrames, startFrame, framePaths, handleResize, renderFrame, onLoadingProgress]);

  // Subscribe to Framer Motion spring-smoothed scroll changes
  useMotionValueEvent(smoothProgress, "change", (latestProgress) => {
    onProgressUpdate?.(latestProgress);

    // Map 0 -> 1 to frame index 0 -> totalFrames - 1
    const frameIndex = Math.max(0, Math.min(Math.round(latestProgress * (totalFrames - 1)), totalFrames - 1));

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;

      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }

      animationFrameIdRef.current = requestAnimationFrame(() => {
        renderFrame(frameIndex);
      });
    }
  });

  return (
    <div
      ref={containerRef}
      id="hero"
      className="relative h-[520vh] md:h-[760vh] w-full bg-white"
    >
      {/* Sticky viewport frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
        {/* Live Three.js 3D Particle & Color-Matched WebGL Stage for Mobile Portrait */}
        <ThreeBackdrop scrollProgress={smoothProgress} />

        <canvas
          ref={canvasRef}
          className="relative z-[1] block h-full w-full"
          style={{
            backgroundColor: "transparent",
            opacity: isFirstFrameLoaded ? 1 : 0.4,
            transition: "opacity 0.6s ease-out",
          }}
        />

        {/* Narrative Parallax Overlay sitting at z-10 with smoothed scroll progress */}
        <ScrollyContext.Provider value={{ scrollYProgress: smoothProgress }}>
          <div className="absolute inset-0 z-10">
            {typeof children === "function" ? children(smoothProgress) : children}
          </div>
        </ScrollyContext.Provider>
      </div>
    </div>
  );
};

