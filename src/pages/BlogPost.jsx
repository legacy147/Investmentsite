import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowLeft } from 'react-icons/fi';
import SEO from '../components/SEO/SEO';

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Mock blog post data - in a real app, you'd fetch this based on slug
  const post = {
    slug: 'investment-strategies-2026',
    title: 'Top Investment Strategies for 2026',
    content: `
      <p>As we look ahead to 2026, the investment landscape continues to evolve rapidly. 
      Here are the key strategies that forward-thinking investors should consider.</p>
      
      <h2>1. Diversification Across Sectors</h2>
      <p>The traditional approach of diversifying across stocks and bonds is no longer sufficient. 
      Consider adding exposure to private equity, real estate, and alternative assets to your portfolio.</p>
      
      <h2>2. Technology and AI Focus</h2>
      <p>Artificial intelligence and machine learning continue to reshape industries. 
      Companies leveraging these technologies are positioned for significant growth.</p>
      
      <h2>3. Sustainable Investing</h2>
      <p>ESG factors are becoming increasingly important. Investments in green energy, 
      sustainable agriculture, and clean technology offer both returns and positive impact.</p>
      
      <h2>4. Global Market Exposure</h2>
      <p>Don't limit yourself to domestic markets. Emerging economies offer growth 
      opportunities that can enhance portfolio returns.</p>
    `,
    author: 'Michael Chen',
    date: '2026-02-15',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    category: 'Market Analysis',
    readTime: '5 min read'
  };

  // If post not found, redirect to blog
  if (!post) {
    navigate('/blog');
    return null;
  }

  return (
    <>
      <SEO title={`${post.title} - InvestPro Blog`} />
      
      <div className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto container-padding">
          {/* Back Button */}
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 
                     hover:text-primary-500 transition-colors mb-6"
          >
            <FiArrowLeft />
            <span>Back to Blog</span>
          </button>

          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            
            <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400 mb-4">
              <span className="flex items-center space-x-1">
                <FiCalendar className="w-4 h-4" />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </span>
              <span className="flex items-center space-x-1">
                <FiUser className="w-4 h-4" />
                <span>{post.author}</span>
              </span>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                {post.category}
              </span>
              <span className="text-sm">{post.readTime}</span>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.img
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover rounded-xl mb-8"
          />

          {/* Article Content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-lg font-semibold mb-4">Share this article</h3>
            <div className="flex space-x-4">
              <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Facebook
              </button>
              <button className="p-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors">
                Twitter
              </button>
              <button className="p-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors">
                LinkedIn
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default BlogPost