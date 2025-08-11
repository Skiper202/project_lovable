import Image from 'next/image';
import Link from 'next/link';

const Partnership = () => {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="https://lh3.googleusercontent.com/mw9NLNF5dN4ZCR7WqI4nmj4M_1MlctVkagLmjGMk5F2xEQuZB8RnwlFV7TgSZlSfBnNt0QStgu2S50XW-xFSxN20HIigVVki1hSw9XG0gGayTg4a=w1440-h1200-n-nu"
          alt="Abstract background image with colorful feather-like patterns"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32 lg:py-48 text-center flex flex-col items-center">
        <div className="max-w-3xl">
          <h2 className="text-4xl sm:text-5xl font-normal text-text-primary !leading-tight tracking-[-0.01em]">
            Our partnership with Darren Aronofsky’s Primordial Soup
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-[640px] mx-auto !leading-relaxed">
            Darren Aronofsky’s Primordial Soup has partnered with Google DeepMind to explore AI as a tool to unlock the next chapter of human creativity.
          </p>
          <Link
            href="https://deepmind.google/models/veo/our-partnership-with-darren-aronofskys-primordial-soup/"
            className="mt-8 inline-block text-base font-medium text-white underline underline-offset-4 decoration-1 decoration-white/50 transition-colors hover:text-accent-orange hover:decoration-accent-orange"
          >
            Watch the film
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Partnership;
