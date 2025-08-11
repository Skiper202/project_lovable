import React from 'react';

const Limitations = () => {
  return (
    <section className="bg-black py-20 px-6">
      <div className="mx-auto max-w-[968px] text-center">
        <h2 className="text-[48px] font-normal leading-[1.1] tracking-[-0.48px] text-white">
          Limitations
        </h2>
        <p className="mt-6 text-base leading-[1.5] text-text-secondary">
          While Veo continues to make incredible strides in video generation,
          creating videos with natural and consistent spoken audio, particularly
          for shorter speech segments, remains an area of active development.
          We're continuously working to refine audio synchronization and eliminate
          instances of incoherent speech.
        </p>
      </div>
    </section>
  );
};

export default Limitations;