// context/HeroContext.tsx
import React, { createContext, useContext, useState } from 'react';

interface HeroContent {
  heading: string;
  subtitle: string;
  setHeroContent: (content: { heading: string; subtitle: string }) => void;
}

const HeroContext = createContext<HeroContent>({
  heading: '',
  subtitle: '',
  setHeroContent: () => {},
});

export const HeroProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [heading, setHeading] = useState('');
  const [subtitle, setSubtitle] = useState('');

  const setHeroContent = ({ heading, subtitle }: { heading: string; subtitle: string }) => {
    setHeading(heading);
    setSubtitle(subtitle);
  };

  return (
    <HeroContext.Provider value={{ heading, subtitle, setHeroContent }}>
      {children}
    </HeroContext.Provider>
  );
};

export const useHero = () => useContext(HeroContext);
