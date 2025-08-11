import Image from 'next/image';

const features = [
  {
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/veo__realism__icon_jEgrwIW.original-25.svg',
    title: 'Re-designed for greater realism',
    description: 'Greater realism and fidelity, including 4k output and Veo 3’s real world physics and audio',
  },
  {
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/veo__prompts__icon_fj4O7rU.original-26.svg',
    title: 'Follows prompts like never before',
    description: 'Improved prompt adherence, meaning more accurate responses to your instructions.',
  },
  {
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/veo__creative-control__icon_HhbvQWy.original-27.svg',
    title: 'Improved creative control',
    description: 'New capabilities to achieve new levels of control, consistency, and creativity.',
  },
];

const FeatureHighlights = () => {
  return (
    <section className="bg-black py-20 px-6">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-normal text-center max-w-4xl mx-auto mb-16 bg-gradient-to-b from-[#ffc84a] to-[#ff9800] bg-clip-text text-transparent">
          Introducing our state-of-the-art Veo 3 model, and new creative capabilities for Veo 2.
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#1a1a1a] rounded-lg p-10 border border-white/10 flex flex-col items-start h-full">
              <Image src={feature.iconSrc} alt={`${feature.title} icon`} width={48} height={48} unoptimized />
              <h3 className="text-2xl font-normal text-white mt-8 mb-4">
                {feature.title}
              </h3>
              <p className="text-[#b3b3b3] text-base leading-6 font-normal">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;
