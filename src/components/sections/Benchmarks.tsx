import React from 'react';

const Benchmarks = () => {
  return (
    <section id="benchmarks" className="bg-primary-background py-20 px-6 sm:py-24 lg:py-32">
      <div className="container mx-auto flex flex-col items-center text-center">
        <h2 className="text-[2.5rem] font-normal leading-tight text-text-primary md:text-[48px]">
          Benchmarks
        </h2>
        <p className="mt-4 max-w-3xl text-base font-normal leading-normal text-text-secondary">
          Veo has achieved state of the art results in head-to-head comparisons of outputs by human raters over top video generation models.
        </p>
        <a
          href="https://deepmind.google/models/veo/evals/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-full bg-gradient-to-b from-[#ffb74d] to-[#f57c00] px-6 py-3 text-sm font-medium text-text-primary transition duration-300 ease-in-out hover:brightness-110"
        >
          View benchmarks
        </a>
      </div>
    </section>
  );
};

export default Benchmarks;
