import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Home/Hero';
import Stats from '../components/Home/Stats';
import InvestmentPlans from '../components/Home/InvestmentPlans';
import WhyChooseUs from '../components/Home/WhyChooseUs';
import Testimonials from '../components/Home/Testimonials';
import CallToAction from '../components/Home/CallToAction';
import SEO from '../components/SEO/SEO';

const Home = () => {
  return (
    <>
      <SEO 
        title="InvestPro - Smart Investment Solutions"
        description="Discover professional investment opportunities with expert guidance. Start building your wealth today."
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Hero />
        <Stats />
        <InvestmentPlans />
        <WhyChooseUs />
        <Testimonials />
        <CallToAction />
      </motion.div>
    </>
  );
};

export default Home