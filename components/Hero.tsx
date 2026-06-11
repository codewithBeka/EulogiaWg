"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";

import { Button } from "./ui/button";
import VideoPreview from "./VideoPreview";
import { HiMiniSpeakerWave, HiMiniSpeakerXMark } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(1);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [loadedVideos, setLoadedVideos] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const totalVideos = 4;
  const nextVdRef = useRef<HTMLVideoElement | null>(null);
  const mainVdRef = useRef<HTMLVideoElement | null>(null);

  const loading = loadedVideos < totalVideos - 1;

  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };

  // Manual click to switch videos (optional)
  const handleMiniVdClick = () => {
    setHasStarted(true);
    changeVideo();
  };

  // Automatically change when video ends
  const handleVideoEnd = () => {
    setHasStarted(true);
    changeVideo();
  };

  const changeVideo = () => {
    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1);
  };

  // GSAP transition animation between videos
  useGSAP(
    () => {
      const nextVideo = nextVdRef.current;
      if (hasStarted && nextVideo) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => {
            nextVideo.currentTime = 0;
            nextVideo.play().catch(() => {});
          },
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  // Scroll-triggered shape morph animation
  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const getVideoSrc = (index: number): string => `/videos/hero-${index}.mp4`;

  // Mute / Unmute toggle
  const toggleMute = () => {
    setIsMuted((prev) => !prev);
    if (mainVdRef.current) {
      mainVdRef.current.muted = !mainVdRef.current.muted;
    }
    if (nextVdRef.current) {
      nextVdRef.current.muted = !nextVdRef.current.muted;
    }

      // Animate button feedback
    gsap.fromTo(
      "#mute-toggle",
      { scale: 0.8, opacity: 0.7 },
      { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }
    );
  };

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {/* Loading overlay */}
      {loading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
          <div className="three-body">
            <div className="three-body__dot" />
            <div className="three-body__dot" />
            <div className="three-body__dot" />
          </div>
        </div>
      )}

      {/* Video container */}
      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          {/* Mini preview video with parallax effect */}
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <VideoPreview>
              <div
                onClick={handleMiniVdClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <video
                  ref={nextVdRef}
                  src={getVideoSrc((currentIndex % totalVideos) + 1)}
                  loop={false}
                  muted={isMuted}
                  id="current-video"
                  className="size-64 origin-center scale-150 object-cover object-center"
                  onLoadedData={handleVideoLoad}
                />
              </div>
            </VideoPreview>
          </div>

          {/* Transition video */}
          <video
            ref={nextVdRef}
            src={getVideoSrc(currentIndex)}
            loop={false}
            muted={isMuted}
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoad}
            onEnded={handleVideoEnd}
          />

          {/* Background video */}
          <video
            ref={mainVdRef}
            src={getVideoSrc(
              currentIndex === totalVideos - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop={false}
            muted={isMuted}
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
            onEnded={handleVideoEnd}
          />
        </div>

        {/* Foreground text */}
        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
          G<b>A</b>MING
        </h1>

        {/* Overlay content */}
        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              redefi<b>n</b>e
            </h1>

            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Enter the Metagame Layer <br /> Unleash the Play Economy
            </p>

            <div className="flex items-center gap-3">
              <Button
                id="watch-trailer"
                className="bg-yellow-300 flex-center gap-1"
              >
                <TiLocationArrow />
                Watch trailer
              </Button>

              {/* Mute / Unmute button */}
                  {/* Floating Mute/Unmute Button */}
            <Button
              id="mute-toggle"
              onClick={toggleMute}
              className="absolute bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:scale-110"
            >
              {isMuted ? (
                <HiMiniSpeakerXMark className="size-6" />
              ) : (
                <HiMiniSpeakerWave className="size-6" />
              )}
            </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Background heading */}
      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
        G<b>A</b>MING
      </h1>
    </div>
  );
};

export default Hero;
