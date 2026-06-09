"use client";
import { useEffect, useRef } from "react";
import { useMotionValueEvent, useTransform, MotionValue } from "framer-motion";

interface Props {
  progress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export function ZondaScrollCanvas({ progress, totalFrames, imageFolderPath }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${imageFolderPath}/${i}.jpg`;
      loadedImages.push(img);
    }
    images.current = loadedImages;
  }, [totalFrames, imageFolderPath]);

  const frameIndex = useTransform(progress, [0, 1], [0, totalFrames - 1]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const index = Math.min(Math.max(Math.floor(latest), 0), totalFrames - 1);
    const img = images.current[index];

    if (img && img.complete) {
      const pixelRatio = window.devicePixelRatio || 1;
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      
      if (canvas.width !== displayWidth * pixelRatio || canvas.height !== displayHeight * pixelRatio) {
        canvas.width = displayWidth * pixelRatio;
        canvas.height = displayHeight * pixelRatio;
      }
      
      // Save context state before applying scale
      ctx.save();
      ctx.scale(pixelRatio, pixelRatio);

      const hRatio = displayWidth / img.width;
      const vRatio = displayHeight / img.height;
      const ratio = Math.min(hRatio, vRatio);
      
      const centerShift_x = (displayWidth - img.width * ratio) / 2;
      const centerShift_y = (displayHeight - img.height * ratio) / 2;  
      
      ctx.clearRect(0, 0, displayWidth, displayHeight);
      ctx.drawImage(img, 0, 0, img.width, img.height,
                      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      ctx.restore();
    }
  });

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
    />
  );
}
