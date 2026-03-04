import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiClock, FiShield, FiArrowRight } from 'react-icons/fi';

const InvestmentCard = ({ investment }) => {
  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Low': return 'text-green-500 bg-green-100 dark:bg-green-900/30';
      case 'Moderate': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30';
      case 'Moderate-High': return 'text-orange-500 bg-orange-100 dark:bg-orange-900/30';
      case 'High': return 'text-red-500 bg-red-100 dark:bg-red-900/30';
      default: return 'text-gray-500 bg-gray-100 dark:bg-gray-900/30';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
    >
      <Link to={`/investment/${investment.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={investment.image}
            alt={investment.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getRiskColor(investment.riskLevel)}`}>
              {investment.riskLevel} Risk
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
            {investment.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
            {investment.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400">Min</div>
              <div className="font-bold text-primary-500">
                ${investment.minInvestment.toLocaleString()}
              </div>
            </div>
            <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400">Expected</div>
              <div className="font-bold text-green-500">{investment.expectedReturn}</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
            <div className="flex items-center space-x-1">
              <FiClock className="w-4 h-4" />
              <span>{investment.termLength}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiTrendingUp className="w-4 h-4" />
              <span>{investment.category}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <span className="text-primary-500 font-semibold group-hover:translate-x-2 transition-transform inline-flex items-center">
              View Details <FiArrowRight className="ml-2" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default InvestmentCard