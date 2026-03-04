import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
      <div className="max-w-4xl mx-auto text-center container-padding">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-6"
        >
          Ready to Start Your Investment Journey?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-white/90 mb-8"
        >
          Join thousands of investors who have already started building their wealth with us.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/investments"
            className="inline-flex items-center justify-center bg-white text-primary-600 
                     hover:bg-gray-100 font-semibold py-4 px-10 rounded-lg text-lg 
                     transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Explore Investments
            <FiArrowRight className="ml-2" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center border-2 border-white 
                     text-white hover:bg-white hover:text-primary-600 font-semibold 
                     py-4 px-10 rounded-lg text-lg transition-all duration-300 
                     transform hover:scale-105"
          >
            Talk to Advisor
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction