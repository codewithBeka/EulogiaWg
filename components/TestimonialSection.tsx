"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";



const cards = [
  {
    src: "/videos/hero-1.mp4",
    rotation: "rotate-[-10deg]",
    name: "Madison",
    img: "/images/about.png",
    translation: "translate-y-[-5%]",
  },
  {
    src: "/videos/hero-2.mp4",
    rotation: "rotate-[4deg]",
    name: "Alexander",
    img: "/images/about.png",
  },
  {
    src: "/videos/hero-3.mp4",
    rotation: "rotate-[-4deg]",
    name: "Andrew",
    img: "/images/about.png",
    translation: "translate-y-[-5%]",
  },
  {
    src: "/videos/hero-4.mp4",
    rotation: "rotate-[4deg]",
    name: "Bryan",
    img: "/images/about.png",
    translation: "translate-y-[5%]",
  },
  {
    src: "/videos/hero-1.mp4",
    rotation: "rotate-[-10deg]",
    name: "Chris",
    img: "/images/about.png",
  },
  {
    src: "/videos/hero-2.mp4",
    rotation: "rotate-[4deg]",
    name: "Devante",
    img: "/images/about.png",
    translation: "translate-y-[5%]",
  },
  {
    src: "/videos/hero-3.mp4",
    rotation: "rotate-[-3deg]",
    name: "Melisa",
    img: "/images/about.png",
    translation: "translate-y-[10%]",
  },
];


const TestimonialSection: React.FC = () => {
  const vdRef = useRef<(HTMLVideoElement | null)[]>([]);

  useGSAP(() => {
    gsap.set(".testimonials-section", {
      marginTop: "-140vh",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top bottom",
        end: "200% top",
        scrub: true,
      },
    });

    tl.to(".testimonials-section .first-title", {
      xPercent: 70,
    })
      .to(
        ".testimonials-section .sec-title",
        {
          xPercent: 25,
        },
        "<"
      )
      .to(
        ".testimonials-section .third-title",
        {
          xPercent: -50,
        },
        "<"
      );

    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "10% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
      },
    });

    pinTl.from(".vd-card", {
      yPercent: 150,
      stagger: 0.2,
      ease: "power1.inOut",
    });
  });

  const handlePlay = (index: number) => {
    const video = vdRef.current[index];
    if (video) video.play();
  };

  const handlePause = (index: number) => {
    const video = vdRef.current[index];
    if (video) video.pause();
  };

  return (
    <section className="testimonials-section relative w-full min-h-screen bg-[#faeade] overflow-hidden">
      <div className="absolute size-full flex flex-col items-center pt-[1vw]">
        <h1 className="text-black first-title">What&apos;s</h1>
        <h1 className="text-[#e3a458] sec-title">Everyone</h1>
        <h1 className="text-black third-title">Talking</h1>
      </div>

     
        <div className="flex items-center justify-center gap-8 pt-[30vh] pb-20 ">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation} ${card.rotation}`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => {
                vdRef.current[index] = el;
              }}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
