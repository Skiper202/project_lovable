'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, VolumeX, Volume2, Plus, Minus } from 'lucide-react';
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
  hasAudio?: boolean;
}

const VideoPlayer = React.forwardRef<HTMLDivElement, VideoPlayerProps>(
  ({ src, poster, className, hasAudio = false }, ref) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(hasAudio ? false : true);
    const [isMuted, setIsMuted] = useState(true);

    const togglePlay = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (videoRef.current) {
        if (videoRef.current.paused) {
          videoRef.current.play().catch(console.error);
        } else {
          videoRef.current.pause();
        }
      }
    };

    const toggleMute = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (videoRef.current) {
        const newMutedState = !videoRef.current.muted;
        videoRef.current.muted = newMutedState;
        setIsMuted(newMutedState);
      }
    };

    useEffect(() => {
        if (videoRef.current && !hasAudio) {
            videoRef.current.play().catch(console.error);
        }
    }, [hasAudio]);

    return (
      <div ref={ref} className={cn("relative group/video w-full h-full rounded-lg overflow-hidden bg-black", className)} onClick={() => togglePlay()}>
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop
          muted={isMuted}
          playsInline
          autoPlay={!hasAudio}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        >
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/video:opacity-100 transition-opacity flex items-center justify-center">
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
                {hasAudio && (
                <button
                    onClick={toggleMute}
                    className="bg-black/60 text-white p-2.5 rounded-full hover:bg-black/80 transition-colors"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                )}
                <button
                    onClick={(e) => togglePlay(e)}
                    className="bg-black/60 text-white p-2.5 rounded-full hover:bg-black/80 transition-colors"
                    aria-label={isPlaying ? "Pause" : "Play"}
                >
                    {isPlaying ? <Pause size={20} className="fill-white" /> : <Play size={20} className="fill-white ml-0.5" />}
                </button>
            </div>
        </div>
      </div>
    );
  }
);
VideoPlayer.displayName = "VideoPlayer";


const PromptDisplay = ({ prompt, className }: { prompt: string; className?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={cn("bg-[#1A1A1A] rounded-b-lg p-3 text-sm text-text-secondary relative", className)}>
        <p className="pr-8">
            <span className="text-white/80">Prompt: </span>
            {isOpen ? prompt : `${prompt.substring(0, 100)}...`}
        </p>
        <button onClick={() => setIsOpen(!isOpen)} className="absolute top-3 right-3 text-white/50 hover:text-white">
            {isOpen ? <Minus size={16}/> : <Plus size={16}/>}
        </button>
    </div>
  )
}

const CapabilitySection = ({ title, description, children, className }: { title: string, description: string, children: React.ReactNode, className?: string }) => (
    <div className={cn("mt-24 text-center", className)}>
        <h3 className="text-4xl font-normal text-white">{title}</h3>
        <p className="text-lg text-text-secondary mt-4 max-w-3xl mx-auto">{description}</p>
        <div className="mt-8">
            {children}
        </div>
    </div>
);

const capabilitiesData = {
    referenceVideo: {
        title: "Reference powered video",
        description: "Ensure videos align with your creative intent by giving Veo images of a scene, a character, or an object to guide the generation.",
        videoSrc: "https://deepmind.google/api/blob/website/media/veo__r2v.mp4",
        poster: "https://lh3.googleusercontent.com/VqiRWu1kgOl3dIDPnFCV_YjVb6IuNabRcvqqFqkrBa5OQzhZ_wOG8VAzQyl32sn_mzE3z6sWOtTwEjop7-jUzWUoy0Vq8EvAN1tqYrqn48b7XcW34ho=w1070"
    },
    matchStyle: {
        title: "Match your style",
        description: "Capture your desired aesthetic by providing a style reference image, and Veo will generate videos with the same visual style, from paintings to cinematic looks.",
        items: [
            { type: 'image', src: 'https://lh3.googleusercontent.com/S_9VCQNwW4eNoLHrvMPrsIh5d_j8ZYDmCSob9ylygNeW-LKPxbZjZ9RbupbWlYFpk9PTXM_tD4l82vy3KSE2worrLpNzH4_awxNk3LuGtb3o3RYczg=w512', label: 'Input image' },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_be0a1d5c-15f5-44ce-a076-dd51c6647e61_dd5570be-ceba-4f10-8cd6-927edc323a7f_0_video_0.mp4', label: 'Output video', prompt: "Rendered in an intricate origami art style using complex, angular folds and crisp creases. A multi-layered diorama depicts a cute neighborhood street entirely from folded paper – houses with sharp rooflines, precise white picket fences, and layered, geometric flowers and rose bushes in vibrant paper hues. Focused lighting enhances the dimensionality. A vibrant origami cat, its body segmented by distinct, sharp folds, moves with articulated, deliberate steps along the paper sidewalk. Its limbs shift segment by segment, maintaining crisp creases as it progresses. The viewpoint tracks smoothly alongside the cat, revealing successive layers of the detailed papercraft neighborhood scrolling past, enhancing the scene's geometric depth and dimensionality." },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_4679e096-a82d-4678-9710-bd8f5923fe3b_57b70e82-6871-44ed-890f-037a03d5947d_0_video_0.mp4', poster: 'https://lh3.googleusercontent.com/EP0BoZBp6x_OPzbuXJEqc1mEiwOebTvRVPNaJoeleTcKBEWe3YOiN2kl1HNtKRqvg9t9Bi6So7HTPRKpuNDTCqLBN7dofDWlWxNKBFvPkcQrORI4Sg=w512', label: 'Output video', prompt: "Rendered in an intricate origami art style using complex, angular folds and crisp creases within a detailed, multi-layered paper diorama featuring a sharply folded bus stop sign. Focused lighting enhances the geometric shapes. Five distinct origami children, constructed with precise folds defining summer clothes and angular backpacks, populate the scene. Two figures stand facing each other, their paper heads tilting slightly back and forth on sharp neck creases in articulated movements suggesting conversation. The remaining three figures execute a game: their folded leg sections bend sharply at distinct knee creases, then straighten abruptly, causing their entire forms to lift momentarily off the paper ground plane before settling back, repeating this crisp, angular jumping motion. Each movement is segmented and deliberate." },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_22979284-9092-475d-885a-3bf9f736bdc8_4ac03981-3378-4afa-8fa8-e1e080db5d0e_4_video_0.mp4', poster: 'https://lh3.googleusercontent.com/EVa4FjhmYHTMRAIwqEXZKkpZy-9NwxRvYXfDskcZWgx8WvLwUd0RMzt42GGH2X1fsEQx1wGsDniPsetHcNvIGN-Wh8nqRdl-QhhfmLnve8bftHcw2w=w512', label: 'Output video', prompt: "Rendered in an intricate origami art style using complex, angular folds and crisp creases within a multi-layered paper diorama. Focused lighting enhances geometric shapes and dimensionality. A vibrant yellow school bus, constructed with sharp, precise folds defining its iconic shape, moves with deliberate, segmented progression along a winding road represented by a crisply folded paper strip. As the bus navigates the road's angular turns, its distinct paper facets catch and reflect the focused light, showcasing its geometric form. Its angular wheels might rotate sectionally or simply slide along the paper path. Above, the sky is a flat blue paper layer, featuring sharply folded, geometric white clouds and a bright, faceted origami sun casting crisp shadows across the layered scene." }
        ]
    },
    consistentCharacters: {
        title: "Keep your characters consistent",
        description: "Ensure characters maintain their appearance across different scenes in your videos by giving Veo reference images of your character.",
        items: [
            { type: 'image', src: 'https://lh3.googleusercontent.com/sqIiYy5pP1P0TPro2WTRjUKtWDlNoOpfSS5oqjvYsEEh0aYWkjN0XeOI5eW3eyyOQQ5NcgosladOepnPnbiL3ta8u-WzncVpW_jtQOerf5ZPk5AWcA=w512', label: 'Input image' },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_0806b1b7-fc1f-4bba-8b90-febc755c3ba6_A_cute_monster_202505121604_0002_1.mp4', poster:'https://lh3.googleusercontent.com/qkvLuiHwoXEH8iw4LD4NDYEOTLCzfvOXnHjWWOX64VUxuRDpJrjlUuZZctklzGU53f-L9BLR492NdYWDPJTWrL9ZpU6sX_r9TbC3aw1yS_unn1fPWQ=w512', label: 'Output video', prompt: 'a cute monster dancing' },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_e88815cd-4ac3-4f94-95a9-c242f64f914a_Cute_monster_swimming_202505121603_1.mp4', poster:'https://lh3.googleusercontent.com/QHr2lS5JQiQpm_gDNOw03bWsZguqeK3h9JlZuNWYBSnvSR_hM5cOaEUHqkBsF_fo212Ko8vDD0Qtgd5OH3eY3k2OhHhubM1FG0HT9eNo8qAJ2KHRoA=w512', label: 'Output video', prompt: 'a cute monster swimming underwater' },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_964caa18-c333-4ca8-a4c2-ad3cd2d7e67a_b60bff73-b312-4b3b-9918-0f8ea5ccf13c_4_video_0.mp4', poster:'https://lh3.googleusercontent.com/hPrcAyleXvv4OChlkTtLk1io696loZWBlwKIj_aYPpw0gTbuxyGGEC16eEjVsb_21C9v8RHFxmt0Q6XuSia0jIw66kCIBZtj2BNl3YnU5jUpMxlgjg=w512', label: 'Output video', prompt: 'a cute monster walking in a candy wonderland' }
        ]
    },
    cameraControls: {
        title: "Camera controls",
        description: "Precisely control the framing and exact movement of shots in your video using camera controls.",
        items: [
            { label: 'Move back', videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_a155-ccfff61cb0a4_14_1.mp4', poster: 'https://lh3.googleusercontent.com/Lwc9RBWhbjY1sXcAxApL07VTO0xqCW42GQtnorVk3PmDKh0fqQHXCmOruLBfVuLyvzNCtpUz-IUsMj9avAstJxXOsYQtearoZ9-rbFaQH_nIv_O8=w512'},
            { label: 'Zoom in', videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_a155-ccfff61cb0a4_14_1.mp4', poster: 'https://lh3.googleusercontent.com/Lwc9RBWhbjY1sXcAxApL07VTO0xqCW42GQtnorVk3PmDKh0fqQHXCmOruLBfVuLyvzNCtpUz-IUsMj9avAstJxXOsYQtearoZ9-rbFaQH_nIv_O8=w512'},
            { label: 'Move up', videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_a155-ccfff61cb0a4_14_1.mp4', poster: 'https://lh3.googleusercontent.com/Lwc9RBWhbjY1sXcAxApL07VTO0xqCW42GQtnorVk3PmDKh0fqQHXCmOruLBfVuLyvzNCtpUz-IUsMj9avAstJxXOsYQtearoZ9-rbFaQH_nIv_O8=w512'},
            { label: 'Move right', videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_a155-ccfff61cb0a4_14_1.mp4', poster: 'https://lh3.googleusercontent.com/Lwc9RBWhbjY1sXcAxApL07VTO0xqCW42GQtnorVk3PmDKh0fqQHXCmOruLBfVuLyvzNCtpUz-IUsMj9avAstJxXOsYQtearoZ9-rbFaQH_nIv_O8=w512'}
        ]
    },
    firstLastFrame: {
        title: "First & last frame",
        description: "Create natural transitions between images provided for the first and last frame.",
        firstFrame: 'https://lh3.googleusercontent.com/sAJ-IcgkGXX-dznEn96f51pfLtoVoBcl8eyhmlu3kImxRre47UecqnrjUDu5mMXaRAIUdlbZxbe0jJq_HZI5ufuM2L-ZUlrfVth9VZtV1VoM2bdq=w288',
        lastFrame: 'https://lh3.googleusercontent.com/NfHyJ6pKQWJG4mxqG9EPs9tqcafv1ow-_IEyGwNeZCBAJvymLKnI7Dii08RVFY4v-0HbtMwR5HBuekeVRsdFEbD8mQl2wP9oX7XqWsBodlAreXQV7IU=w288',
        videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_A_block_of__1.mp4',
        poster: 'https://lh3.googleusercontent.com/qnWah6kdB9wk-b-jXobh4_WNnYrlLZQsus4K7V_EBA1OJJzlVA7U7kh0GkleBBjPpc0FumxYFpQ2M70x3wIV73VAbOTee6LEA1y3j5whF98N6b5ezw=w616',
        prompt: 'A block of marble turns into a griffon sculpture',
    },
    outpainting: {
        title: "Outpainting",
        description: "Go beyond the original frame. Outpainting expands your video with new, matching parts that look real, helping it fit any screen size or shape.",
        items: [
            { label: 'Input video', src: 'https://deepmind.google/api/blob/website/media/us_wm_554cd992-51ce-48ae-a7e9-eba175d3d7f7_6a053dff-5eef-485a-91bf-f6d9cd3f06b2_0_video_0.mp4', poster: 'https://lh3.googleusercontent.com/8pbwsDauSOaRqldEX-BWusDXCYUSVTHKx97iZtHWd8p1t2eAgRU08NiNs_U6nigzNJOvOAJKLXWARg2iI2d8OUPBggwblXj-ibPRK_qntHPCY-O45w=w512' },
            { label: 'Output video', src: 'https://deepmind.google/api/blob/website/media/us_wm_41bfcb3d-1d2c-4385-b562-03242d4c1a3e_a14517a4-7eb9-444d-8f81-5390b856107e_0_video_0.mp4', poster: 'https://lh3.googleusercontent.com/yXof-JYMt7haMmh9yseGwlOcpVkHGw2j39D1kKYO1VasSvf84Y6y4E2N21e9q7pMc44JOJE9BD5LBpzHFv-W3GqTdWFtIQjeHcCEFGPvhIaiBYpg9D8=w512' }
        ]
    },
    addObject: {
        title: "Add object",
        description: "Reimagine videos by introducing new objects - from realistic details to fantastical elements. Veo considers scale, interactions, and shadows to create a natural, realistic-looking video.",
        items: [
            { label: 'Input video', src: 'https://deepmind.google/api/blob/website/media/us_wm_night_forest_snow_1.mp4', poster: 'https://lh3.googleusercontent.com/Ya4kmfG5jZwNsFo9wrUwTNQcz8ZQksjGPmohy56Ixvz7Tgy7ylEckzHOiwUWMHErJXid6lwRA0r8BxUb6JZXz0RmzlSkBAiPxre3uB464RiLry5I=w512' },
            { label: 'Output video', src: 'https://deepmind.google/api/blob/website/media/us_wm_night_forest_snow_inserted_1.mp4', poster: 'https://lh3.googleusercontent.com/g34vLutLH6NzhlNexxJiTqwbjC-UVt-uqCQxy-KucUkFVj7ACHmlr-Z1zMMPPXHzRd0mPx9xmaNE2q19wpq9iQys5ZxVB-GFDMXQyBlJpQHP96JQjeQ=w512', prompt: 'Add a man with a torch' }
        ]
    },
    removeObject: {
        title: "Remove object",
        description: "Seamlessly eliminate unwanted objects from videos - from distracting details to large items. Veo preserves the scene's natural composition, interactions, and shadows.",
        items: [
            { label: 'Input video', src: 'https://deepmind.google/api/blob/website/media/us_wm_veo_2_792c9917-dcad-4272-bf7d-1ccf7ce1081d_bab3dce1-35d4-4c3d-b0f4-c6e819fc2_k5NxocQ.mp4', poster: 'https://lh3.googleusercontent.com/Ap1r2DlZ_ql9ooz66Fc_iy3RLj3PJ6lwxp5gaLBLkujSQWqeuX6DLZslrWJkme8Tv5cEsMlUIcj3hsdZ1AMPknztfOfQDgrMb-UnMWPvCCvUfuwD2w=w512' },
            { label: 'Output video', src: 'https://deepmind.google/api/blob/website/media/us_wm_2b963087-a227-4984-b333-88eabb35553e_a46aa06d-c14f-4c85-a428-05332b9bfa88_0__o4C8eX9.mp4', poster: 'https://lh3.googleusercontent.com/ABfd2w9iVGJbtnhkWwwZrfw6grKmTah7jLMnW0u10qSQnr8x9jq6VIsHiW8EWdILQLW6qYjKVJdQO2yndjV4eRGWAttbXuCkakoVXsbIQPatCMz4TA=w512', prompt: 'Remove spaceship' }
        ]
    },
    characterControls: {
        title: "Character controls",
        description: "Bring characters to life, using your body, face and voice to animate them.",
        subDescription: "Use your body to drive lifelike character movement and expressive actions that respond to your movements.",
        items: [
            { type: 'video', label: 'Input video', src: 'https://deepmind.google/api/blob/website/media/us_wm_37df55ac-940a-4b20-8761-4b9996eee6ff_Emotion_Bar_02_FL.mp4', poster: 'https://lh3.googleusercontent.com/YVUyb4LAh_XVVmh2LgHOlrrYqSYVMujlRaqAphe0DzNtVbFQil80ql7yzfYNU2SQJUmwb5BipCP8jJXegir0zH1reibYfu1XN7xJGnUBo5D8NMxj=w400' },
            { type: 'image', label: 'Input image', src: 'https://lh3.googleusercontent.com/761ySK7r6lkCMwFX1MXZ2W78AbcoUbVUk1NhHY7ufjjJUIS5aeA5TfyjlQ-2Or0HbJId9Eh1VXXDiNec5zC8V-hT-UFjrSWA1eQFonPCYF2deudggg=w400' },
            { type: 'video', label: 'Output video', src: 'https://deepmind.google/api/blob/website/media/us_wm_43eef02c-bb8b-48d4-9580-ff7a30d1856f_bdf28890-9878-4e95-b996-2ce6611a389c_ba_S4JEuZv.mp4', poster: 'https://lh3.googleusercontent.com/bsBpTE3CrLlLmBbO9bVudHLI7Z2FKF4pTRobJ4R7RfEWS4kF6KVRhuZErIeks3nOIKGx_VtJtBqRjHcsPw5ojuyf4sxcVC0qt7ycB5N3jfFm9HrG=w400', hasAudio: true }
        ]
    },
    motionControls: {
        title: "Motion controls",
        description: "Define the exact movement of objects in your video. Select an object and define their path, and Veo will bring them to life in motion.",
        items: [
            { type: 'image', src: 'https://lh3.googleusercontent.com/jmQqcZz5Sv9cCSwUsVztxM271sWbVKr9zccfowqQMLwjXI7NBWCX01Xqmyhb4wipayL_1WuESvCGGTWD-VKv2duxNibwjUhTWcxkFRY-TBlBoEMzUA=w512' },
            { type: 'video', src: 'https://deepmind.google/api/blob/website/media/us_wm_02fda6f1-8e25-4e03-883d-e3dc18b7d988_i2v_veo2_controls_guided_motion_doodle__jniAfYl.mp4', poster: 'https://lh3.googleusercontent.com/gxPCtlbv96T3c6ftjZ5u4GeVzaKscleJVN12pjVBOa8NwUviAzNSWMfJJq_frKO14WAqs9TTOGsbyvZjCMeALAUxKPiQTUUrvwTSLz5fVMvX4lr2BQ=w512' }
        ]
    }
};

export default function Veo2Capabilities() {
    
    return (
        <div id="capabilities" className="py-20 px-6 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="text-center">
                    <h2 className="text-5xl font-normal leading-tight text-white">New capabilities for Veo 2</h2>
                    <p className="text-xl text-text-secondary mt-6 max-w-xl mx-auto">Greater control, consistency, and creativity than ever before.</p>
                </div>

                <CapabilitySection title={capabilitiesData.referenceVideo.title} description={capabilitiesData.referenceVideo.description}>
                    <div className="rounded-lg border border-white/10 p-2 md:p-4">
                        <div className="aspect-[1070/521] w-full">
                           <VideoPlayer src={capabilitiesData.referenceVideo.videoSrc} poster={capabilitiesData.referenceVideo.poster} />
                        </div>
                        <div className="flex flex-col md:flex-row gap-2 md:gap-4 mt-2 md:mt-4">
                           <div className="relative flex-1 aspect-[535/347] overflow-hidden rounded-md flex items-center justify-center">
                             <img src={capabilitiesData.referenceVideo.poster} alt="Character reference" className="absolute w-[200%] max-w-[200%] h-auto -left-full top-0" />
                           </div>
                           <div className="text-white text-3xl font-light self-center">+</div>
                           <div className="relative flex-1 aspect-[535/347] overflow-hidden rounded-md flex items-center justify-center">
                             <img src={capabilitiesData.referenceVideo.poster} alt="Scene reference" className="absolute w-[200%] max-w-[200%] h-auto -right-full top-0" />
                           </div>
                        </div>
                    </div>
                </CapabilitySection>
                
                <CapabilitySection title={capabilitiesData.matchStyle.title} description={capabilitiesData.matchStyle.description}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        {capabilitiesData.matchStyle.items.map((item, index) => (
                            <div key={index} className="flex flex-col">
                                {item.type === 'image' ? (
                                    <img src={item.src} alt={item.label} className="w-full rounded-lg aspect-video object-cover" />
                                ) : (
                                    <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                                        <VideoPlayer src={item.src} poster={item.poster} />
                                    </div>
                                )}
                                <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg">
                                    <p className="text-white/80">{item.label}</p>
                                    {'prompt' in item && item.prompt && <PromptDisplay prompt={item.prompt} className='bg-transparent p-0 mt-2'/>}
                                </div>
                            </div>
                        ))}
                    </div>
                </CapabilitySection>

                <CapabilitySection title={capabilitiesData.consistentCharacters.title} description={capabilitiesData.consistentCharacters.description}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                         {capabilitiesData.consistentCharacters.items.map((item, index) => (
                            <div key={index} className="flex flex-col">
                                {item.type === 'image' ? (
                                    <img src={item.src} alt={item.label} className="w-full rounded-t-lg aspect-video object-cover" />
                                ) : (
                                    <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                                        <VideoPlayer src={item.src} poster={item.poster} />
                                    </div>
                                )}
                                <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg min-h-[60px]">
                                    <p className="text-white/80">{item.label}</p>
                                    {'prompt' in item && item.prompt && <p className="mt-1">{item.prompt}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </CapabilitySection>

                <CapabilitySection title={capabilitiesData.cameraControls.title} description={capabilitiesData.cameraControls.description}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                         {capabilitiesData.cameraControls.items.map((item, index) => (
                            <div key={index} className="flex flex-col">
                                <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                                    <VideoPlayer src={item.videoSrc} poster={item.poster} />
                                </div>
                               <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg">
                                    <p className="text-white/80">{item.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CapabilitySection>
                
                <CapabilitySection title={capabilitiesData.firstLastFrame.title} description={capabilitiesData.firstLastFrame.description}>
                     <div className="flex flex-col items-center">
                        <div className="flex gap-4 justify-center">
                            <div>
                                <img src={capabilitiesData.firstLastFrame.firstFrame} alt="First frame" className="rounded-lg"/>
                                <p className="text-sm text-text-secondary mt-2">First frame</p>
                            </div>
                            <div>
                                <img src={capabilitiesData.firstLastFrame.lastFrame} alt="Last frame" className="rounded-lg"/>
                                <p className="text-sm text-text-secondary mt-2">Last frame</p>
                            </div>
                        </div>
                        <div className="mt-6 w-full max-w-2xl text-left">
                            <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                               <VideoPlayer src={capabilitiesData.firstLastFrame.videoSrc} poster={capabilitiesData.firstLastFrame.poster}/>
                            </div>
                            <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg">
                                <p className="text-white/80">Output video</p>
                                <p className="mt-1">{capabilitiesData.firstLastFrame.prompt}</p>
                            </div>
                        </div>
                     </div>
                </CapabilitySection>
                
                 <CapabilitySection title={capabilitiesData.outpainting.title} description={capabilitiesData.outpainting.description}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                         {capabilitiesData.outpainting.items.map((item, index) => (
                            <div key={index} className="flex flex-col">
                                <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                                    <VideoPlayer src={item.src} poster={item.poster}/>
                                </div>
                                <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg">
                                    <p className="text-white/80">{item.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CapabilitySection>

                <CapabilitySection title={capabilitiesData.addObject.title} description={capabilitiesData.addObject.description}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                         {capabilitiesData.addObject.items.map((item, index) => (
                            <div key={index} className="flex flex-col">
                                <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                                     <VideoPlayer src={item.src} poster={item.poster}/>
                                </div>
                                <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg min-h-[60px]">
                                    <p className="text-white/80">{item.label}</p>
                                    {'prompt' in item && item.prompt && <p className="mt-1">{item.prompt}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </CapabilitySection>

                <CapabilitySection title={capabilitiesData.removeObject.title} description={capabilitiesData.removeObject.description}>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                         {capabilitiesData.removeObject.items.map((item, index) => (
                            <div key={index} className="flex flex-col">
                                <div className="aspect-video w-full rounded-t-lg overflow-hidden">
                                    <VideoPlayer src={item.src} poster={item.poster}/>
                                </div>
                                <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg min-h-[60px]">
                                    <p className="text-white/80">{item.label}</p>
                                    {'prompt' in item && item.prompt && <p className="mt-1">{item.prompt}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </CapabilitySection>

                <CapabilitySection title={capabilitiesData.characterControls.title} description={capabilitiesData.characterControls.description}>
                    <div className="flex flex-col md:flex-row items-start justify-center gap-6 text-left">
                        {capabilitiesData.characterControls.items.map((item, index) => (
                            <div key={index} className="flex flex-col w-full md:w-1/3">
                                {item.type === 'image' ? (
                                    <img src={item.src} alt={item.label} className="w-full rounded-t-lg aspect-square object-cover" />
                                ) : (
                                    <div className="aspect-square w-full rounded-t-lg overflow-hidden">
                                        <VideoPlayer src={item.src} poster={item.poster} hasAudio={item.hasAudio} />
                                    </div>
                                )}
                                <div className="p-3 text-sm text-text-secondary bg-[#1A1A1A] rounded-b-lg min-h-[60px]">
                                    <p className="text-white/80">{item.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-base text-text-secondary mt-4 max-w-md mx-auto">{capabilitiesData.characterControls.subDescription}</p>
                </CapabilitySection>

                <CapabilitySection title={capabilitiesData.motionControls.title} description={capabilitiesData.motionControls.description}>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                         {capabilitiesData.motionControls.items.map((item, index) => (
                            <div key={index}>
                                {item.type === 'image' ? (
                                    <img src={item.src} alt="Motion control UI" className="rounded-lg" />
                                ) : (
                                    <div className="aspect-video rounded-lg overflow-hidden">
                                        <VideoPlayer src={item.src} poster={item.poster} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </CapabilitySection>
            </div>
        </div>
    );
}

