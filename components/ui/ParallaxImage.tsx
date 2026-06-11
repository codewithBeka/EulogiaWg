"use client";

import Image from "next/image";
import clsx from "clsx";
import React, { useEffect, useRef } from "react";

type ParallaxImageProps = {
  /** Image source URLs (can be from public/ or remote) */
  foregroundSrc: string;
  backgroundSrc: string;
  /** Optional custom Tailwind / class names */
  className?: string;
  /** Optional alt texts */
  foregroundAlt?: string;
  backgroundAlt?: string;
};

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  foregroundSrc,
  backgroundSrc,
  className,
  foregroundAlt = "",
  backgroundAlt = "",
}) => {
  const backgroundRef = useRef<HTMLDivElement | null>(null);
  const foregroundRef = useRef<HTMLDivElement | null>(null);

  const targetPosition = useRef({ x: 0, y: 0 });
  const currentPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let frameId: number;

    const onMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xPercent = (event.clientX / innerWidth - 0.5) * 2;
      const yPercent = (event.clientY / innerHeight - 0.5) * 2;

      targetPosition.current = {
        x: xPercent * -20,
        y: yPercent * -20,
      };
    };

    const animate = () => {
      const { x: targetX, y: targetY } = targetPosition.current;
      const { x: currentX, y: currentY } = currentPosition.current;

      const newX = currentX + (targetX - currentX) * 0.1;
      const newY = currentY + (targetY - currentY) * 0.1;

      currentPosition.current = { x: newX, y: newY };

      if (backgroundRef.current)
        backgroundRef.current.style.transform = `translate(${newX}px, ${newY}px)`;

      if (foregroundRef.current)
        foregroundRef.current.style.transform = `translate(${newX * 2.5}px, ${newY * 2.5}px)`;

      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className={clsx("grid grid-cols-1 place-items-center", className)}>
      {/* Background Image */}
      <div
        ref={backgroundRef}
        className="col-start-1 row-start-1 transition-transform duration-300 ease-out"
      >
        <Image
          src={backgroundSrc}
          alt={backgroundAlt}
          width={800}
          height={500}
          className="w-11/12 select-none pointer-events-none"
          draggable={false}
        />
      </div>

      {/* Foreground Image */}
      <div
        ref={foregroundRef}
        className="col-start-1 row-start-1 transition-transform duration-300 ease-out flex items-center justify-center"
      >
        <Image
          src={foregroundSrc}
          alt={foregroundAlt}
          width={600}
          height={500}
          className="h-full max-h-[500px] w-auto select-none pointer-events-none"
          draggable={false}
        />
      </div>
    </div>
  );
};

export default ParallaxImage;
