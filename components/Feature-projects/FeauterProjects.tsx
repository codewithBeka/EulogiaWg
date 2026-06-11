"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import AnimatedHeaderSection from "./AnimatedHeaderSection";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";

import { motion, useScroll, useTransform } from "framer-motion";


gsap.registerPlugin(ScrollTrigger);



type SectionData = {
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  theme: "Blue" | "Orange" | "Navy" | "Lime";
};

const sections: SectionData[] = [
  {
    title: "Crafted for the Kickflip",
    description:
      "Built for big tricks and hard landings, our boards are designed to handle every flip, grind, and bail. Perfect balance, every time.",
    buttonText: "Shop Boards",
    imageSrc:
      "https://images.prismic.io/suburbia/Z1NboJbqstJ98Lhi_guy-3.png?auto=format%2Ccompress&height=600&fit=max&w=3840",
    theme: "Blue",
  },
  {
    title: "Not Just a Deck, It’s Your Canvas",
    description:
      "Each board is a canvas for expression, crafted for those who treat the backstreets as their own art gallery.",
    buttonText: "Shop Boards",
    imageSrc:
      "https://images.prismic.io/suburbia/Z1NbwJbqstJ98LiW_guy-4.png?auto=format%2Ccompress&height=600&fit=max&w=1920",
    theme: "Orange",
  },
  {
    title: "Built for Hard Landings",
    description:
      "Skateboarding isn’t always smooth. Our boards are built tough to survive the scuffs, scratches, and slams that come with real skating.",
    buttonText: "Shop Boards",
    imageSrc:
      "https://images.prismic.io/suburbia/Z1NboZbqstJ98Lhl_guy-2.png?auto=format%2Ccompress&height=600&fit=max&w=3840",
    theme: "Navy",
  },
  {
    title: "Fueling the Next Generation",
    description:
      "We’re committed to supporting young skaters and DIY projects, giving back to the communities that keep skateboarding alive and evolving.",
    buttonText: "Shop Boards",
    imageSrc:
      "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840",
    theme: "Lime",
  },
];

export const FeauterProjects: React.FC = () => {
  const serviceRefs = useRef<HTMLDivElement[]>([]);
  const isDesktop =true; // Replace with actual media query check if needed

  useGSAP(() => {
    serviceRefs.current.forEach((el) => {
      if (!el) return;
      gsap.from(el, {
        y: 200,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        duration: 1,
        ease: "circ.out",
      });
    });
  }, []);

  return (
    <section id="services" className="min-h-screen  rounded-t-4xl">

      {sections.map((section: SectionData, index: number) => {
          const isImageLeft = index % 2 === 0;
           const isFirst = index === 0;

        // Ladder effect: increasing top offset per index (in vh for consistent spacing)
        const topOffset = isFirst ? "0vh" : `${index * 8}vh`;
        

        return (
          <div
            ref={(el) => {
              if (el) serviceRefs.current[index] = el;
          }}
          key={index}
          className={clsx(
                "sticky h-screen   px-10 pt-6 pb-12   flex flex-col md:flex-row items-center justify-center gap-10  md:px-20 transition-all duration-700",
                section.theme === "Blue" && "bg-blue-600 text-white",
                section.theme === "Orange" && "bg-orange-500 text-white",
                section.theme === "Navy" && "bg-slate-900 text-white",
                section.theme === "Lime" && "bg-lime-400 text-black"
              )}
          style={
              {
                  top: topOffset,
                  marginBottom: `${(sections.length - index - 1) * 2}rem`,
                }
              
          }
        >
           <motion.div
                  className={clsx(
                    "flex-1 flex justify-center items-center",
                    isImageLeft ? "order-1" : "order-2"
                  )}
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    whileHover={{
                      rotateY: isImageLeft ? 5 : -5,
                      rotateX: -2,
                      scale: 1.05,
                      transition: { duration: 0.4, ease: "easeOut" },
                    }}
                    className="perspective-1000"
                  >
                    <Image
                      src={section.imageSrc}
                      alt={section.title}
                      width={600}
                      height={400}
                      className="w-full h-auto rounded-xl shadow-2xl"
                    />
                  </motion.div>
                </motion.div>
          
                <motion.div
                  className={clsx(
                    "flex-1 flex flex-col gap-6 justify-center",
                    isImageLeft ? "order-2" : "order-1"
                  )}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-5xl font-bold">{section.title}</h2>
                  <p className="text-lg md:text-xl leading-relaxed">
                    {section.description}
                  </p>
                  <Link
                    href="#"
                    className="inline-block rounded bg-black px-6 py-3 text-white hover:bg-gray-800 transition"
                  >
                    {section.buttonText}
                  </Link>
                </motion.div>
        </div>
      )})}
    </section>
  );
};

export default FeauterProjects;
