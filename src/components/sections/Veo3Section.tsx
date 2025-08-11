"use client";

import { useState, useRef, useEffect, FC, ReactNode } from 'react';
import { Play, Pause, Volume2, VolumeX, Plus, Minus } from 'lucide-react';

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');

// --- DATA ---

const sailorVideo = {
  src: 'https://deepmind.google/api/blob/website/media/us_wm_veo_3_a-medium-shot-frames-an-old-sailor-his-knitted-blue-sailor-hat_LLpQrIw.mp4',
  prompt: `A medium shot frames an old sailor, his knitted blue sailor hat casting a shadow over his eyes, a thick grey beard obscuring his chin. He holds his pipe in one hand, gesturing with it towards the churning, grey sea beyond the ship's railing. "This ocean, it's a force, a wild, untamed might. And she commands your awe, with every breaking light"`
};

const owlVideoSrc = 'https://deepmind.google/api/blob/website/media/us_wm_veo_3_extend_a-follow-shot-of-a-wise-old-owl-high-in-the-air-peeking-through_0pYjNAp.mp4';
const owlCarouselItems = [
  { prompt: "A follow shot of a wise old owl high in the air, peeking through the clouds in a moonlit sky above a forest. The wise old owl carefully circles a clearing looking around to the forest floor. After a few moments, it dives down to a moonlit path and sits next to a badger. Audio: wings flapping, birdsong, loud and pleasant wind rustling and the sound of intermittent pleasant sounds buzzing, twigs snapping underfoot, croaking. A light orchestral score with woodwinds throughout with a cheerful, optimistic rhythm, full of innocent curiosity." },
  { prompt: `A wise old owl and a nervous badger sit on a moonlit forest path. "They left behind a...a 'ball' today. It bounced higher than I can jump.” the badger stammered, trying to comprehend it. “What manner of magic is that?" the owl hooted thoughtfully. Audio: Owl hooting, badger's nervous chitters, rustling leaves, crickets.` },
  { prompt: "A wise old owl flies away out of the frame and a nervous young badger runs in a different direction out of the frame. In the background, you can see a squirrel hurrying past making noise of rustling dried autumn leaves as it goes. Audio: birdsong, loud and leaves rustling, and the sound of intermittent pleasant sounds buzzing, twigs snapping underfoot, and the sounds of squirrels scurrying through the dried autumn leaves. The sound of an owl hooting in the distance, badger's nervous chitters, rustling leaves, crickets, sounds that are full of innocent curiosity." }
];

const gridVideoData = [
  {
    videoSrc: 'https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_a-medium-shot-historical-adventure-setting-warm-lamplight-illumi.mp4',
    prompt: `A medium shot, historical adventure setting: Warm lamplight illuminates a cartographer in a cluttered study, poring over an ancient, sprawling map spread across a large table. Cartographer: "According to this old sea chart, the lost island isn't myth! We must prepare an expedition immediately!"`
  },
  {
    videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_a-detective-interrogates-a-nervous-looking-rubber-duck-where-wer_.mp4',
    prompt: `A detective interrogates a nervous-looking rubber duck. "Where were you on the night of the bubble bath?!" he quacks. Audio: Detective's stern quack, nervous squeaks from rubber duck.`
  },
  {
    videoSrc: 'https://deepmind.google/api/blob/website/media/us_wm_a155-ccfff61cb0a4_14_1.mp4',
    prompt: `A close up of spies exchanging information in a crowded train station with uniformed guards patrolling nearby "The microfilm is in your ticket" he murmured pretending to check his watch "They're watching the north exit" she warned casually adjusting her scarf "Use the service tunnel" Commuters rush past oblivious to the covert exchange happening amid announcements of arrivals and departures`
  },
  {
    videoSrc: 'https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_camping-stop-motion-camper-i-m-one-with-nature-now-bear-nature-w.mp4',
    prompt: `Camping (Stop Motion): Camper: "I'm one with nature now!" Bear: "Nature would prefer some personal space."`
  },
  {
    videoSrc: 'https://deepmind.google.api/blob/website/media/veo__veo-3__us_wm_the-scene-explodes-with-the-raw-visceral-and-unpredictable-energ.mp4',
    poster: 'https://lh3.googleusercontent.com/seshzbazFP6MMut2aDWP-zJIhS93EnyCgKKX7qcqcMrn8T36D8x332HgpkWib28EJ3dXi1KnGbVMYe1Ixe4h85qu-34mMcjYiKEzxugn5D8lpEiZNQ=w512',
    prompt: `The scene explodes with the raw, visceral, and unpredictable energy of a hardcore off-road rally, captured with a dynamic, almost found-footage or embedded sports documentary aesthetic. The camera is often shaky, seemingly mounted inside one of the vehicles or held by a daring spectator very close to the action, frequently splattered with mud or water, catching unintentional lens flares from the natural, often harsh, sunlight filtering through trees or reflecting off wet surfaces. We are immersed in a challenging, untamed natural environment – perhaps a dense, muddy forest trail, a treacherous rocky incline littered with loose scree, or a series_of shallow, fast-flowing river crossings. Several heavily modified, entirely unidentifiable, and unbranded off-road vehicles are engaged in a frenetic, no-holds-barred race. These are not showroom models; they are custom-built, rugged machines – open-wheeled buggies with exposed engines and prominent roll cages, heavily armored pickup trucks with oversized, knobby tires and snorkel exhausts, their original forms and manufacturers completely obscured by extreme modifications, layers of caked-on mud, and a general air of brutal functionality. The dominant sounds are the deafening, guttural roar of powerful, untamed engines, the whine of transmissions, the percussive impact of suspension bottoming out, and the constant spray of mud and water. Within an 8-second sequence, one of the lead vehicles, a low-slung, open-cockpit buggy so caked in thick, brown mud that its original color is a mystery, approaches a wide, shallow river crossing at incredible speed. Without the slightest hesitation, its unseen driver powers straight into the water. The impact sends an enormous, almost solid, opaque sheet of muddy water, mixed with stones and debris from the riverbed, spectacularly high into the air, completely engulfing the small buggy for a terrifying moment, obscuring it from view as if it has been swallowed by the river itself. Right on its tail, a pursuing, equally mud-encrusted, custom-built truck – a hulking, high-clearance beast with a heavily reinforced external roll cage and no discernible badging – arrives at the river crossing just as this massive wall of airborne water reaches its peak. Instead of slowing or attempting to find a clearer path, the truck's driver, with unwavering aggression, plunges directly into and through this opaque, turbulent curtain of muddy spray at full throttle. A split second later, the truck bursts out from the other side of the deluge, water cascading from its roof and chassis, its oversized windshield wipers struggling frantically to clear the torrent of muddy water obscuring the driver's vision. It lands heavily on the far bank, suspension groaning, but still in hot pursuit of the now-reappearing buggy. This thrilling, messy, and visually spectacular sequence of one vehicle creating a massive environmental obstacle and the next immediately conquering it through sheer force, forms the core, immersive, attention-grabbing event of the 8-second sequence. The race continues with undiminished ferocity, the natural terrain itself an active participant in the conflict.`
  },
  {
    videoSrc: 'https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_the-scene-opens-with-a-top-down-or-wide-angle-shot-showcasing-a.mp4',
    poster: 'https://lh3.googleusercontent.com/7XsS8ldkvffrnMnmcguOGMqGK-plYQ1uJ_6hbH2yRRgwVeJb09KMW4Daygyq5OqOKP8cxsfPBUVXPuYL7kMtwDDwsxrfEvJHLoh3BlGJMaWTuVql=w512',
    prompt: `The scene opens with a top-down or wide-angle shot showcasing a vast, perfectly flat, neutral-colored surface – perhaps the polished concrete floor of an enormous, empty aircraft hangar, or a giant, minimalist tabletop stretching beyond the frame, under bright, even, shadowless studio lighting. This surface is meticulously covered with thousands upon thousands of small, identical, brightly colored paper squares, arranged in a simple, orderly grid. Each square is a single, vibrant, uncreased sheet – a sea of reds, blues, yellows, greens, oranges, creating a stunning, static mosaic of pure potential. The atmosphere is one of quiet anticipation, a sense of immense latent energy waiting to be unleashed. There is no visible mechanism, no hint of how these papers might be manipulated. Within an 8-second sequence, initiated by an unseen cue – perhaps a subtle, almost inaudible, low-frequency hum that ripples almost invisibly across the surface, or a sudden, soft flash of diffused light – all the thousands of paper squares simultaneously, and with breathtaking precision, leap a few inches into the air as if startled into life. Then, in a mesmerizing, perfectly synchronized, and incredibly high-speed aerial ballet, they begin to fold themselves in mid-air. With impossible, almost magical celerity and accuracy, unseen forces guide each individual square through a complex series of sharp creases, neat tucks, and intricate folds. The swarm of fluttering, self-constructing papers is a blur of color and motion, a chaotic yet utterly controlled explosion of activity. Within a mere five to six seconds, this frenetic process of airborne origami completes. Each of the thousands of squares has transformed into an identical, perfectly formed, complex origami figure – perhaps graceful cranes with outstretched wings, delicate multi-petaled lotus flowers, or miniature, intricately detailed dragons. In the final two to three seconds of the sequence, these newly formed origami figures, still hovering in mid-air, then smoothly and rapidly arrange themselves, like a flock of perfectly trained birds or a sophisticated, self-organizing swarm of nanobots, into a stunning, larger, three-dimensional collective pattern or a recognizable mosaic image – perhaps a giant, hovering sphere composed of countless tiny birds, or a complex, flowing wave of flowers, or even a pixel-perfect, three-dimensional representation of a face or symbol. This collective sculpture holds its form for a beat before the individual origami figures begin to gently, gracefully, and silently settle back down onto the surface, now arranged in their magnificent new configuration. This entire rapid, impossible, and beautiful transformation – from simple squares to a synchronized swarm of self-folding forms creating a complex collective artwork – is the core, eye-popping, and meticulously detailed VFX spectacle of the 8-second sequence. The visual is one of magical precision, emergent complexity, and the beauty of mass synchronized action.`
  },
  {
    videoSrc: 'https://deepmind.google/api/blob/website/media/veo__veo-3__us_wm_a-keyboard-whose-keys-are-made-of-different-types-of-candy-typin_1.mp4',
    prompt: `A keyboard whose keys are made of different types of candy. Typing makes sweet, crunchy sounds. Audio: Crunchy, sugary typing sounds, delighted giggles.`
  },
  {
    videoSrc: 'https://deepmind.google.api/blob/website/media/veo__veo-3__us_wm_veo_3_a-snow-covered-plain-of-iridescent-moon-dust-under-twilight-skie.mp4',
    prompt: `A snow-covered plain of iridescent moon-dust under twilight skies. Thirty-foot crystalline flowers bloom, refracting light into slow-moving rainbows. A fur-cloaked figure walks between these colossal blossoms, leaving the only footprints in untouched dust.`
  },
  {
    videoSrc: 'https://deepmind.google.api/blob/website/media/veo__veo-3__us_wm_a-african-american-classical-violinist-with-intense-focus-plays-_1.mp4',
    prompt: `A woman, classical violinist with intense focus plays a complex, rapid passage from a Vivaldi concerto in an ornate, sunlit baroque hall during a rehearsal. Their bow dances across the strings with virtuosic speed and precision. Audio: Bright, virtuosic violin playing, resonant acoustics of the hall, distant footsteps of crew, conductor's occasional soft count-in (muffled), rustling sheet music.`
  },
  {
    videoSrc: 'https://deepmind.google.api/blob/website/media/veo__veo-3__us_wm_a-close-up-in-a-smooth-slow-pan-focuses-intently-on-diced-onions.mp4',
    prompt: `A close up in a smooth, slow pan focuses intently on diced onions hitting a scorching hot pan, instantly creating a dramatic sizzle. Audio: distinct sizzle.`
  }
];

// --- COMPONENTS ---

const VideoWithControls: FC<{ videoSrc: string; poster?: string; className?: string }> = ({ videoSrc, poster, className }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);

    const togglePlay = () => {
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

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };
    
    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const onPlay = () => setIsPlaying(true);
            const onPause = () => setIsPlaying(false);
            video.addEventListener('play', onPlay);
            video.addEventListener('pause', onPause);
            setIsPlaying(!video.paused);
            return () => {
                video.removeEventListener('play', onPlay);
                video.removeEventListener('pause', onPause);
            };
        }
    }, []);

    return (
        <div className={cn("relative rounded-lg overflow-hidden group", className)}>
            <video
                ref={videoRef}
                src={videoSrc}
                poster={poster}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover aspect-video"
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={toggleMute} className="bg-black/50 backdrop-blur-sm rounded-full w-9 h-9 flex items-center justify-center p-0 transition-transform hover:scale-110">
                    {isMuted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
                </button>
                <button onClick={togglePlay} className="bg-black/50 backdrop-blur-sm rounded-full w-9 h-9 flex items-center justify-center p-0 transition-transform hover:scale-110">
                    {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white pl-0.5" />}
                </button>
            </div>
        </div>
    );
};

const ExpandablePrompt: FC<{ prompt: ReactNode; className?: string; isLarge?: boolean }> = ({ prompt, className, isLarge = false }) => {
    const [expanded, setExpanded] = useState(false);
  
    return (
      <div className={cn("flex items-start gap-x-2 text-sm text-text-secondary leading-snug tracking-tighter", className)}>
          <div className={cn("transition-all duration-300", !expanded && (isLarge ? 'line-clamp-3' : 'line-clamp-2'))}>
              <span className="font-medium text-white">Prompt:</span> {prompt}
          </div>
          <button
              onClick={() => setExpanded(!expanded)}
              className="flex-shrink-0 bg-transparent p-0 w-4 h-4 mt-0.5"
              aria-label={expanded ? 'Collapse prompt' : 'Expand prompt'}
          >
              <div className="bg-neutral-800 rounded-full w-4 h-4 flex items-center justify-center">
                {expanded ? (
                    <Minus className="w-3 h-3 text-text-secondary" />
                ) : (
                    <Plus className="w-3 h-3 text-text-secondary" />
                )}
              </div>
          </button>
      </div>
    );
};

const OwlCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="w-full">
            <VideoWithControls videoSrc={owlVideoSrc} className="aspect-video" />
            <div className="mt-4 px-1 max-w-4xl mx-auto">
                <ExpandablePrompt 
                    prompt={owlCarouselItems[activeIndex].prompt} 
                    isLarge={true}
                    className="min-h-[60px]"
                />
            </div>
            <div className="flex justify-center items-center gap-2 mt-4">
                {owlCarouselItems.map((_, index) => (
                    <button key={index} onClick={() => setActiveIndex(index)} className="p-0 bg-transparent">
                        {activeIndex === index ? (
                            <div className="w-6 h-1 bg-accent-orange rounded-full transition-all duration-300"></div>
                        ) : (
                            <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full transition-all duration-300 hover:bg-neutral-400"></div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default function Veo3Section() {
    return (
        <section id="veo-3" className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center">
                    <h2 className="text-[48px] font-normal leading-none tracking-tight">Veo 3</h2>
                    <p className="mt-4 text-2xl lg:text-3xl max-w-3xl mx-auto leading-tight text-white">
                        Video, meet audio. Our latest video generation model, designed to empower filmmakers and storytellers.
                    </p>
                </div>

                <div className="mt-12">
                    <VideoWithControls videoSrc={sailorVideo.src} className="aspect-video" />
                    <div className="mt-4 px-1 max-w-4xl mx-auto">
                        <ExpandablePrompt 
                            prompt={sailorVideo.prompt}
                            isLarge={true}
                            className="min-h-[60px]"
                        />
                    </div>
                </div>

                <p className="text-3xl lg:text-[40px] tracking-tight font-normal text-center bg-gradient-to-r from-white via-white to-orange-400/80 text-transparent bg-clip-text max-w-4xl mx-auto my-20 lg:my-[88px] leading-tight">
                    Veo 3 lets you add sound effects, ambient noise, and even dialogue to your creations – generating all audio natively. It also delivers best in class quality, excelling in physics, realism and prompt adherence.
                </p>

                <OwlCarousel />

                <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
                    {gridVideoData.map((item, index) => (
                        <div key={index}>
                            <VideoWithControls videoSrc={item.videoSrc} poster={item.poster} />
                            <div className="mt-4 px-1">
                                <ExpandablePrompt prompt={item.prompt} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

