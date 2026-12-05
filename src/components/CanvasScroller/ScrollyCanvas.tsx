"use client";

import React, { useEffect, useRef, useState, useCallback, createContext, useContext } from "react";
import { useScroll, useMotionValueEvent, useSpring, MotionValue } from "framer-motion";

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

    if (canvasAspect <= 1.0) {
      // Mobile / Portrait view: full-bleed cover matching 9:16 frame seamlessly
      if (canvasAspect > imgAspect) {
        renderW = w;
        renderH = w / imgAspect;
        offsetY = (h - renderH) / 2;
      } else {
        renderH = h;
        renderW = h * imgAspect;
        offsetX = (w - renderW) / 2;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, imgW, imgH, offsetX, offsetY, renderW, renderH);
      return;
    }

    // Desktop / Landscape view: fit full 9:16 vertical frame height cleanly without vertical crop
    renderH = h;
    renderW = h * imgAspect;
    offsetX = (w - renderW) / 2;
    offsetY = 0;

    ctx.fillStyle = "#160C07";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, imgW, imgH, offsetX, offsetY, renderW, renderH);
  };

  // Resize canvas with devicePixelRatio scaling
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.parentElement?.clientWidth || window.innerWidth;
    const displayHeight = canvas.parentElement?.clientHeight || window.innerHeight;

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
      className="relative h-[650vh] md:h-[750vh] w-full bg-white"
    >
      {/* Sticky viewport frame — full-bleed below the h-20 navbar with zero empty space */}
      <div className="sticky top-20 h-[calc(100svh-5rem)] w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="relative z-[1] block h-full w-full object-cover"
          style={{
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

