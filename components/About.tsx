"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { useRef } from "react";
import AnimatedTitle from "./ui/AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const clipAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: "#clip",
          start: "center center",
          end: "+=800 center",
          scrub: 0.5,
          pin: true,
          pinSpacing: true,
        },
      });

      clipAnimation.to(".mask-clip-path", {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        ease: "power1.inOut",
      });
    },
    { scope: sectionRef }
  );

  return (
    <div id="about" ref={sectionRef} className="min-h-screen overflow-x-hidden">
      {/* --- Heading and Intro Section --- */}
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className=" text-sm uppercase md:text-lg">
          Welcome to Zentry
        </p>


        <div>
        <AnimatedTitle
          title='Disc<b>o</b>ver the world&apos;s <br /> largest shared <b>a</b>dventure'
          containerClass="mt-5 text-center !text-black"
        />
        </div>

        <div className="about-subtext max-w-xl text-center px-5">
          <p className=" text-base md:text-lg">
            The Game of Games begins—your life, now an epic MMORPG.
          </p>
          <p className="mt-2 text-gray-500">
            Zentry unites every player from countless games and platforms, both
            digital and physical, into a unified Play Economy.
          </p>
        </div>
      </div>

      {/* --- Scroll-Pinned Background Image Animation --- */}
      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image relative overflow-hidden rounded-3xl">
          <Image
            src="/images/about.png"
            alt="Background"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default About;
