"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

const VideoPinSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  useGSAP(() => {
    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      });
    }
  });



  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        {/* Background Video */}
        <video
          src="/videos/hero-4.mp4"
          playsInline
          muted
          loop
          autoPlay

        />

        <div className="abs-center md:scale-100 scale-200">
          <Image
              src="/images/circle-text.svg"
              alt="Rotating Circle Text"
              width={300}
              height={300}
              className="spin-circle"
              priority
            />
          <div className="play-btn">
             <Image
              src="/images/play.svg"
              alt="Play Button"
              width={20}
              height={20}
              className="size-2 ml-[.5vw]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};



export default VideoPinSection;