import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiTarget, 
  FiEye, 
  FiAward, 
  FiUsers, 
  FiGlobe, 
  FiHeart,
  FiShield,      
  FiTrendingUp,  
} from 'react-icons/fi';
import SEO from '../components/SEO/SEO';

const About = () => {
  const teamMembers = [
    {
      name: 'Michael Chen',
      position: 'CEO & Founder',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: '20+ years in investment management, previously at Goldman Sachs.',
    },
    {
      name: 'Sarah Williams',
      position: 'Chief Investment Officer',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: 'Expert in portfolio management and risk assessment.',
    },
    {
      name: 'James Rodriguez',
      position: 'Head of Research',
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
      bio: 'PhD in Economics, leading our market analysis team.',
    },
    {
      name: 'Emily Thompson',
      position: 'Client Relations',
      image: 'https://randomuser.me/api/portraits/women/63.jpg',
      bio: 'Dedicated to providing exceptional investor support.',
    },
  ];

  const values = [
    {
      icon: FiShield,
      title: 'Trust & Security',
      description: 'Your investments are protected by industry-leading security measures.',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: FiTrendingUp,
      title: 'Performance First',
      description: 'We prioritize consistent returns and long-term growth.',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: FiUsers,
      title: 'Investor Focus',
      description: 'Your goals and needs guide every decision we make.',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: FiGlobe,
      title: 'Global Perspective',
      description: 'Access to opportunities across international markets.',
      color: 'from-indigo-400 to-indigo-600',
    },
  ];

  const stats = [
    { value: '15,000+', label: 'Active Investors' },
    { value: '$250M+', label: 'Total Invested' },
    { value: '14.5%', label: 'Average Return' },
    { value: '12', label: 'Countries' },
  ];

  return (
    <>
      <SEO title="About Us - InvestPro" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="relative max-w-4xl mx-auto text-center container-padding">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Building Wealth Together
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Since 2016, we've helped thousands of investors achieve their financial goals 
            through smart, diversified investments.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg"
            >
              <FiTarget className="w-12 h-12 text-primary-500 mb-4" />
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600 dark:text-gray-400">
                To democratize access to professional investment opportunities and help 
                individuals build sustainable wealth through expert guidance and innovative 
                solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg"
            >
              <FiEye className="w-12 h-12 text-primary-500 mb-4" />
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600 dark:text-gray-400">
                To become the world's most trusted investment platform, known for transparency, 
                performance, and putting investors first.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-shadow text-center"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-lg 
                                  flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary-500 mb-3">{member.position}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About