"use client";

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };
  
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        src="https://deepmind.google/api/blob/website/media/veo__cover_s0RKXWX.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="text-[120px] font-normal leading-none tracking-[-0.05em] text-text-primary">
          Veo
        </h1>
        <p className="mt-4 text-[22px] font-normal leading-tight text-text-secondary">
          Our state-of-the-art video generation model
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="https://gemini.google.com/veo?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
            className="flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-accent-orange px-6 text-sm font-medium text-text-primary transition-transform hover:scale-105"
          >
            Try in Gemini
          </Link>
          <Link
            href="https://labs.google/flow?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
            className="flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-accent-orange px-6 text-sm font-medium text-text-primary transition-transform hover:scale-105"
          >
            Try in Flow
          </Link>
        </div>
      </div>
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
        className="group absolute bottom-6 right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/80 text-white/80 transition-all hover:scale-110 hover:border-white hover:text-white"
      >
        {isPlaying ? (
          <Pause className="h-5 w-5 fill-white/80 transition-colors group-hover:fill-white" />
        ) : (
          <Play className="ml-1 h-5 w-5 fill-white/80 transition-colors group-hover:fill-white" />
        )}
      </button>
    </section>
  );
};

export default HeroSection;