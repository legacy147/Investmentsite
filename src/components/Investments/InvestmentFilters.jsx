import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiX } from 'react-icons/fi';
import { useInvestments } from '../../context/InvestmentContext';

const InvestmentFilters = ({ isOpen, onClose, isDesktop = false }) => {
  const { filters, setFilters } = useInvestments();

  const categories = [
    { value: 'tech', label: 'Tech' },
    { value: 'realestate', label: 'Real Estate' },
    { value: 'green', label: 'Green Energy' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'bonds', label: 'Bonds' },
    { value: 'privateequity', label: 'Private Equity' }
  ];

  const riskLevels = ['Low', 'Moderate', 'Moderate-High', 'High'];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minInvestment: '',
      maxInvestment: '',
      riskLevel: '',
    });
  };

  const FilterContent = () => (
    <div className={isDesktop ? '' : 'p-6'}>
      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   dark:bg-gray-700 dark:text-white"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Risk Level Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Risk Level
        </label>
        <select
          value={filters.riskLevel}
          onChange={(e) => handleFilterChange('riskLevel', e.target.value)}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   dark:bg-gray-700 dark:text-white"
        >
          <option value="">All Risk Levels</option>
          {riskLevels.map(risk => (
            <option key={risk} value={risk}>{risk}</option>
          ))}
        </select>
      </div>

      {/* Investment Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Investment Amount ($)
        </label>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            placeholder="Min"
            value={filters.minInvestment}
            onChange={(e) => handleFilterChange('minInvestment', e.target.value)}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxInvestment}
            onChange={(e) => handleFilterChange('maxInvestment', e.target.value)}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={clearFilters}
          className="flex-1 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                   hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                   dark:text-gray-300"
        >
          Clear All
        </button>
        {!isDesktop && (
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-primary-500 text-white rounded-lg 
                     hover:bg-primary-600 transition-colors"
          >
            Apply Filters
          </button>
        )}
      </div>
    </div>
  );

  // For desktop sidebar, just return the content
  if (isDesktop) {
    return <FilterContent />;
  }

  // For mobile, return the modal
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Filter Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 
                     shadow-2xl z-50 overflow-y-auto"
          >
            <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 
                          dark:border-gray-800 p-6 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <FiFilter className="w-5 h-5 text-primary-500" />
                <h2 className="text-xl font-bold">Filters</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg 
                         transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <FilterContent />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ✅ MAKE SURE THIS LINE IS AT THE VERY BOTTOM OF THE FILE
export default InvestmentFilters