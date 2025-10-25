import React from 'react';

interface HeroProps {
  Heading:string;
  subtitle:string;
}

const Herobg: React.FC<HeroProps> = ({Heading ,subtitle }) => {
   const words = Heading.trim().split(' ');
  const lastWord = words.pop();
  const firstPart = words.join(' ');
  return (
    <section className="bg-gradient-to-b from-primary-light/20 to-white py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
           
            {firstPart} <span className="text-primary">{lastWord}</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {subtitle}
            
          </p>
        </div>
      </div>
    </section>
  );
};

export default Herobg;
