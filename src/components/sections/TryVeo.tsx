import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const platforms = [
  {
    name: "Flow",
    iconSrc: "https://lh3.googleusercontent.com/91RtTSWokTlv0U-e6cP2fLPm45nj7vhzRLt8vyVCBhRkytVTlOwNu3X2XGztPL2yFJKEZBuHuO_4qeOnHl9kAI2V1MIUmkCgeB-w6igMye9i4UWOrw=w107-h107-n-nu",
    href: "https://labs.google/flow?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
  },
  {
    name: "Gemini app",
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__gemini_EZOUBJU.original-32.svg",
    href: "https://gemini.google.com/veo?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
  },
  {
    name: "Google AI Studio",
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__ai-studio_89Q9kWB.original-33.svg",
    href: "https://aistudio.google.com/generate-video?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
  },
  {
    name: "Gemini API",
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__gemini_api.original-34.svg",
    href: "https://ai.google.dev/gemini-api/docs/video?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
  },
  {
    name: "Google Vids",
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__vids.original-35.svg",
    href: "https://docs.google.com/videos/create?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
  },
  {
    name: "Vertex AI Studio",
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__vertex-ai-studio.original-36.svg",
    href: "https://cloud.google.com/vertex-ai/generative-ai/docs/models?hl=en&utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
  },
];

const TryVeoSection = () => {
  return (
    <section id="try-veo" className="bg-primary-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[48px] font-normal leading-none text-center text-text-primary mb-16">
          Try Veo
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block bg-secondary-background rounded-lg p-6 aspect-square flex flex-col justify-between group hover:bg-zinc-800 transition-colors duration-300"
            >
              <Image
                src={platform.iconSrc}
                alt={`${platform.name} icon`}
                width={56}
                height={56}
                className="w-14 h-14"
              />
              <span className="text-xl text-text-primary">{platform.name}</span>
              <ArrowUpRight className="absolute bottom-6 right-6 h-6 w-6 text-text-secondary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TryVeoSection;
