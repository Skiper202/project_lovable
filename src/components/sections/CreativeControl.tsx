"use client";

import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

const videoData = [
  {
    src: "https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_a-delicate-feather-rests-on-a-fence-post-a-gust-of-wind-lifts-it.mp4",
    prompt:
      "A delicate feather rests on a fence post. A gust of wind lifts it, sending it dancing over rooftops. It floats and spins, finally caught in a spiderweb on a high balcony.",
  },
  {
    src: "https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_a-fast-tracking-shot-through-a-futuristic-city-with-buildings-ma.mp4",
    prompt:
      "A fast-tracking shot through a futuristic city with buildings made from reflective organic chrome. It is daytime, rainbows, and an alien planet fills the sky. Camera zooms into robotic bee working inside a reflective organic chrome",
  },
  {
    src: "https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_a-paper-boat-sets-sail-in-a-rain-filled-gutter-it-navigates-the.mp4",
    prompt:
      "A paper boat sets sail in a rain-filled gutter. It navigates the current with unexpected grace. It voyages into a storm drain, continuing its journey to unknown waters.",
  },
];

interface VideoPlayerProps {
  src: string;
  isActive: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, isActive }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isActive) {
      videoElement.play().catch(console.error);
    } else {
      videoElement.pause();
    }

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    videoElement.addEventListener("play", handlePlay);
    videoElement.addEventListener("pause", handlePause);

    return () => {
      videoElement.removeEventListener("play", handlePlay);
      videoElement.removeEventListener("pause", handlePause);
    };
  }, [isActive]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const videoElement = videoRef.current;
    if (videoElement) {
      if (videoElement.paused) {
        videoElement.play();
      } else {
        videoElement.pause();
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.muted = !videoElement.muted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="relative group w-full aspect-video rounded-lg overflow-hidden bg-black">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="bg-black/50 p-2.5 rounded-full text-white hover:bg-white/20 transition-colors focus:outline-none"
             aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <button
            onClick={togglePlay}
            className="bg-black/50 p-2.5 rounded-full text-white hover:bg-white/20 transition-colors focus:outline-none"
             aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? (
              <Pause size={20} className="fill-white" />
            ) : (
              <Play size={20} className="ml-1 fill-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function CreativeControl() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-[48px] font-normal leading-tight tracking-[-1px]">
            Designed for greater control
          </h2>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            Veo 3 features improved prompt adherence, following a series of
            actions and scenes with greater accuracy.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {videoData.map((video, i) => (
                <div key={i} className="w-full flex-shrink-0 px-2 box-border">
                  <VideoPlayer src={video.src} isActive={i === activeIndex} />
                  <div className="mt-6 text-text-secondary text-sm leading-snug">
                    <p>
                      <strong className="text-white/90">Prompt:</strong> {video.prompt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {videoData.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-accent-orange/50 ${
                  activeIndex === i
                    ? "w-8 bg-accent-orange"
                    : "w-2 bg-gray-700 hover:bg-gray-600"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}