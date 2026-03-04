import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiTrendingUp, FiUsers, FiClock, FiAward, FiGlobe } from 'react-icons/fi';

const WhyChooseUs = () => {
  const features = [
    {
      icon: FiShield,
      title: 'Secure & Regulated',
      description: 'All investments are fully regulated and protected by industry standards.',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: FiTrendingUp,
      title: 'Proven Returns',
      description: 'Track record of consistent returns above market average.',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: FiUsers,
      title: 'Expert Management',
      description: 'Team of seasoned financial professionals managing your portfolio.',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: FiClock,
      title: '24/7 Monitoring',
      description: 'Round-the-clock monitoring and real-time portfolio updates.',
      color: 'from-red-400 to-red-600',
    },
    {
      icon: FiAward,
      title: 'Award Winning',
      description: 'Recognized as top investment platform for 5 consecutive years.',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      icon: FiGlobe,
      title: 'Global Access',
      description: 'Invest in opportunities across multiple countries and sectors.',
      color: 'from-indigo-400 to-indigo-600',
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Why Choose InvestPro?</h2>
          <p className="section-subtitle">
            We combine expertise, security, and innovation to deliver exceptional investment experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6 hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${feature.color} 
                                flex items-center justify-center mb-4 group-hover:scale-110 
                                transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs