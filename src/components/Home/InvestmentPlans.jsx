import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInvestments } from '../../context/InvestmentContext';
import InvestmentCard from '../Investments/InvestmentCard';
import { FiArrowRight } from 'react-icons/fi';

const InvestmentPlans = () => {
  const { investments } = useInvestments();
  const featuredInvestments = investments.filter(inv => inv.featured).slice(0, 3);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Featured Investment Opportunities</h2>
          <p className="section-subtitle">
            Carefully selected investment options to match your financial goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredInvestments.map((investment, index) => (
            <motion.div
              key={investment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <InvestmentCard investment={investment} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            to="/investments"
            className="inline-flex items-center space-x-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors"
          >
            <span>View All Investments</span>
            <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestmentPlans