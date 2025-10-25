import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import DownloadApp from '../components/DownloadApp';
import HowToGetStarted from '../components/HowToGetStarted';

interface HomeProps {
  onGetStartedClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onGetStartedClick }) => {
  return (
    <>
      <Hero onGetStartedClick={onGetStartedClick} />
      <HowToGetStarted/>
      <Features />
      <HowItWorks />
      <Testimonials />
      <DownloadApp onDownloadClick={() => {}} />
    </>
  );
};

export default Home;