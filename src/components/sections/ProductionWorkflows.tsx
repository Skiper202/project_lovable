import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const partners = [
  {
    logoSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__partners__01.original-29.svg?',
    logoAlt: 'Promise Logo',
    logoHeight: 28,
    logoWidth: 137,
    description: 'Promise is a GenAI-first movie studio, exploring how Gemini and Veo can improve movie production workflows – from scripts to producing storyboards.',
    href: 'https://ai.google.dev/showcase/promisestudios',
  },
  {
    logoSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__partners__02.original-30.svg?',
    logoAlt: 'Volley Logo',
    logoHeight: 28,
    logoWidth: 120,
    description: 'Volley’s is prototyping with Veo to power visual experiences in its upcoming dungeon crawler. This is a first-of-its-kind game with AI acting as the host, guide, and all of the interactive characters.',
    href: 'https://ai.google.dev/showcase/volley-2',
  },
  {
    logoSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/veo__partners__03.original-31.svg?',
    logoAlt: 'Fal.ai Logo',
    logoHeight: 28,
    logoWidth: 96,
    description: 'Developers on Fal.ai can now combine Veo with other generative media technologies to make new types of creative tools.',
    href: 'http://ai.google.dev/showcase/fal',
  },
];

const ProductionWorkflows = () => {
    return (
        <section className="bg-primary-background py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-light tracking-tight mb-6 text-text-primary">
                Empowering production workflows
              </h2>
              <p className="text-secondary max-w-3xl mx-auto text-lg leading-snug">
                Discover how developers and studios are leveraging Veo to transform storytelling and production.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {partners.map((partner) => (
                <Link
                  key={partner.logoAlt}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group transition-transform duration-300 ease-in-out hover:-translate-y-1.5"
                  aria-label={`Learn more about ${partner.logoAlt}`}
                >
                  <div className="bg-secondary-background rounded-lg p-8 shadow-card flex flex-col h-full">
                    <Image
                      src={partner.logoSrc}
                      alt={partner.logoAlt}
                      width={partner.logoWidth}
                      height={partner.logoHeight}
                      className="h-7 w-auto mb-8"
                    />
                    <p className="text-secondary flex-grow text-base leading-relaxed mb-8">
                      {partner.description}
                    </p>
                    <div className="flex items-center text-text-primary group-hover:text-accent-orange transition-colors duration-300 text-sm font-medium">
                      <span>Learn more</span>
                      <ArrowRight className="ml-1.5 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      );
};

export default ProductionWorkflows;
