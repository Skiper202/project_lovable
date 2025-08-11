"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

const Flow = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="relative h-svh w-full flex items-center justify-center overflow-hidden">
      <video
        ref={videoRef}
        src="https://deepmind.google/api/blob/website/media/veo__flow__background-tint.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/40 z-10" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 space-y-8">
        <h2 className="text-white font-normal text-[18vw] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-none tracking-tighter">
          Flow
        </h2>
        <p className="text-text-secondary text-lg md:text-xl max-w-sm md:max-w-2xl lg:max-w-4xl">
          Built with creatives, for creatives. Flow enables you to create
          seamless cinematic clips, scenes, and stories using our most capable
          generative AI models.
        </p>
        <Link
          href="http://labs.google/flow?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
          target="_blank"
          rel="noopener noreferrer"
          className="bg-accent-orange text-white text-sm font-medium py-3 px-6 rounded-full hover:brightness-110 transition-transform duration-300 ease-in-out transform hover:scale-105"
        >
          Create with Flow
        </Link>
      </div>
      <div className="absolute bottom-8 right-8 z-20">
        <button
          onClick={handlePlayPause}
          className="group grid size-12 place-items-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm transition-colors hover:border-white"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          <div className="relative h-4 w-4">
            <Play
              className={`absolute inset-0 fill-white transition-all duration-300 ${
                isPlaying
                  ? "opacity-0 scale-50"
                  : "opacity-100 scale-100 delay-200"
              }`}
            />
            <div
              className={`absolute inset-0 flex justify-between transition-all duration-300 ${
                isPlaying ? "opacity-100 scale-100 delay-200" : "opacity-0 scale-50"
              }`}
            >
              <div className="h-full w-[3px] bg-white"></div>
              <div className="h-full w-[3px] bg-white"></div>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
};

export default Flow;