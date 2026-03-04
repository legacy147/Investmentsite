import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';
import SEO from '../components/SEO/SEO';

const Blog = () => {
  const posts = [
    {
      slug: 'investment-strategies-2026',
      title: 'Top Investment Strategies for 2026',
      excerpt: 'Discover the most promising investment opportunities and strategies for the coming year.',
      author: 'Michael Chen',
      date: '2026-02-15',
      image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      category: 'Market Analysis',
      readTime: '5 min read'
    },
    {
      slug: 'real-estate-investing',
      title: 'Real Estate Investing in a Digital Age',
      excerpt: 'How technology is transforming real estate investment opportunities.',
      author: 'Sarah Williams',
      date: '2026-02-10',
      image: 'https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80',
      category: 'Real Estate',
      readTime: '4 min read'
    },
    {
      slug: 'green-energy-investments',
      title: 'The Rise of Green Energy Investments',
      excerpt: 'Why sustainable energy is becoming a lucrative investment sector.',
      author: 'James Rodriguez',
      date: '2026-02-05',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80',
      category: 'Green Energy',
      readTime: '6 min read'
    }
  ];

  return (
    <>
      <SEO title="Investment Blog - InvestPro" />
      
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Investment Insights</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Expert analysis, market updates, and investment strategies from our team
          </p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link to={`/blog/${post.slug}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                    <span className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-full text-xs">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <span className="flex items-center space-x-1">
                        <FiCalendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FiUser className="w-4 h-4" />
                        <span>{post.author}</span>
                      </span>
                    </div>
                    <h2 className="text-xl font-bold mb-2 hover:text-primary-500 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center text-primary-500 font-semibold hover:text-primary-600 transition-colors">
                      Read More <FiArrowRight className="ml-2" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog