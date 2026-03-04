import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiGrid, FiList, FiChevronDown } from 'react-icons/fi';
import { useInvestments } from '../context/InvestmentContext';
import InvestmentCard from '../components/Investments/InvestmentCard';
import InvestmentFilters from '../components/Investments/InvestmentFilters';
import SEO from '../components/SEO/SEO';

const Investments = () => {
  const { getFilteredInvestments, sortBy, setSortBy } = useInvestments();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  
  const filteredInvestments = getFilteredInvestments();

  return (
    <>
      <SEO 
        title="Investment Opportunities - InvestPro"
        description="Explore our range of professional investment opportunities across various sectors and risk levels."
      />

      <section className="relative pt-32 pb-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="relative max-w-7xl mx-auto container-padding">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Investment Opportunities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl"
          >
            Discover carefully curated investment options designed to help you achieve your financial goals
          </motion.p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-600 dark:text-gray-400">
                <span className="font-bold text-primary-500">{filteredInvestments.length}</span> investments available
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="md:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 transition-colors"
                >
                  <FiFilter />
                  <span>Filters</span>
                </button>

                <div className="hidden md:flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-primary-500 text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <FiGrid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-primary-500 text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <FiList className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-4 pr-10 py-2 border border-gray-300 dark:border-gray-600 
                             rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500
                             dark:bg-gray-700 dark:text-white cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="return-high">Highest Return</option>
                    <option value="return-low">Lowest Return</option>
                    <option value="min-low">Min Investment (Low to High)</option>
                  </select>
                  <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            <div className="hidden md:block w-64 flex-shrink-0">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24">
                <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <FiFilter />
                  <span>Filters</span>
                </h3>
                <InvestmentFilters isOpen={true} onClose={() => {}} isDesktop={true} />
              </div>
            </div>

            <div className="flex-1">
              {filteredInvestments.length > 0 ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={viewMode}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`grid ${
                      viewMode === 'grid' 
                        ? 'grid-cols-1 md:grid-cols-2' 
                        : 'grid-cols-1'
                    } gap-6`}
                  >
                    {filteredInvestments.map((investment) => (
                      <InvestmentCard key={investment.id} investment={investment} viewMode={viewMode} />
                    ))}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center">
                  <img
                    src="https://illustrations.popsy.co/amber/searching.svg"
                    alt="No results"
                    className="w-48 mx-auto mb-6"
                  />
                  <h3 className="text-2xl font-bold mb-2">No Investments Found</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Try adjusting your filters to see more options
                  </p>
                  <button
                    onClick={() => {
                      setSortBy('featured');
                      // Reset filters logic
                    }}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <InvestmentFilters isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </>
  );
};

export default Investments