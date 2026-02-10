import React from 'react';
import Navigation from '../Components/Navigation';
import Hero from '../Components/Hero';
import Features from '../Components/Features';
import ConnectedDevices from '../Components/ConnectedDevices';
import HowItWorks from '../Components/HowItWorks';
import Team from '../Components/Team';
import Benefits from '../Components/Benefits';
import CTA from '../Components/CTA';
import Reviews from '../Components/reviews';
import Contact from '../Components/Contact';
import Footer from '../Components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Features />
      <ConnectedDevices />
      <HowItWorks />
      <Team />
      <Benefits />
      <CTA />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;