// src/pages/InvestmentDetails.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiTrendingUp, 
  FiClock, 
  FiShield, 
  FiDollarSign,
  FiCalendar,
  FiArrowLeft,
  FiCheck,
  FiBarChart2,
  FiInfo,
  FiPieChart
} from 'react-icons/fi';
import { useInvestments } from '../context/InvestmentContext';
import { useAuth } from '../context/AuthContext';
import PaymentModal from '../components/Payment/PaymentModal';
import InvestmentCalculator from '../components/Investments/InvestmentCalculator';
import SEO from '../components/SEO/SEO';

const InvestmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { investments } = useInvestments();
  const { isAuthenticated } = useAuth();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState(10000);
  const [activeTab, setActiveTab] = useState('overview');
  
  const investment = investments.find(inv => inv.id === parseInt(id));

  if (!investment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Investment Not Found</h2>
          <button onClick={() => navigate('/investments')} className="btn-primary">
            Back to Investments
          </button>
        </div>
      </div>
    );
  }

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Low': return 'text-green-500 bg-green-100 dark:bg-green-900/30';
      case 'Moderate': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30';
      case 'Moderate-High': return 'text-orange-500 bg-orange-100 dark:bg-orange-900/30';
      case 'High': return 'text-red-500 bg-red-100 dark:bg-red-900/30';
      default: return 'text-gray-500 bg-gray-100 dark:bg-gray-900/30';
    }
  };

  const handleInvestClick = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/investment/${id}` } });
      return;
    }
    setShowPaymentModal(true);
  };

  return (
    <>
      <SEO title={`${investment.title} - InvestPro`} />
      
      <div className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto container-padding">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 
                     hover:text-primary-500 transition-colors mb-6"
          >
            <FiArrowLeft />
            <span>Back to Investments</span>
          </button>

          {/* Investment Header */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{investment.title}</h1>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getRiskColor(investment.riskLevel)}`}>
                    {investment.riskLevel} Risk
                  </span>
                  {investment.featured && (
                    <span className="px-3 py-1 bg-primary-500 text-white rounded-full text-sm">
                      Featured
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={handleInvestClick}
                className="btn-primary text-lg px-8 py-3"
              >
                Invest Now
              </button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Investment Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <img
                  src={investment.image}
                  alt={investment.title}
                  className="w-full h-96 object-cover rounded-xl"
                />
              </div>

              {/* Tabs */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="flex border-b border-gray-200 dark:border-gray-700">
                  {['overview', 'details', 'performance'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 px-6 py-4 text-sm font-medium capitalize transition-colors
                        ${activeTab === tab 
                          ? 'text-primary-500 border-b-2 border-primary-500' 
                          : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {activeTab === 'overview' && (
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                        {investment.description}
                      </p>
                      
                      <h3 className="text-xl font-bold mb-4">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {investment.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <FiCheck className="w-5 h-5 text-green-500" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'details' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <FiDollarSign className="w-6 h-6 text-primary-500 mb-2" />
                          <div className="text-sm text-gray-500">Min Investment</div>
                          <div className="text-xl font-bold">${investment.minInvestment.toLocaleString()}</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <FiTrendingUp className="w-6 h-6 text-green-500 mb-2" />
                          <div className="text-sm text-gray-500">Expected Return</div>
                          <div className="text-xl font-bold">{investment.expectedReturn}</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <FiClock className="w-6 h-6 text-blue-500 mb-2" />
                          <div className="text-sm text-gray-500">Term Length</div>
                          <div className="text-xl font-bold">{investment.termLength}</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <FiPieChart className="w-6 h-6 text-purple-500 mb-2" />
                          <div className="text-sm text-gray-500">Category</div>
                          <div className="text-xl font-bold capitalize">{investment.category}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'performance' && (
                    <div>
                      <h3 className="text-xl font-bold mb-4">Historical Performance</h3>
                      <div className="h-80">
                        <InvestmentCalculator investment={investment} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Investment Calculator & CTA */}
            <div className="lg:col-span-1 space-y-6">
              {/* Calculator */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4">Calculate Returns</h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Investment Amount (${investment.minInvestment.toLocaleString()} - ${investment.maxInvestment.toLocaleString()})
                  </label>
                  <input
                    type="range"
                    min={investment.minInvestment}
                    max={investment.maxInvestment}
                    step={1000}
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm">${investment.minInvestment.toLocaleString()}</span>
                    <span className="font-bold text-primary-500">${investmentAmount.toLocaleString()}</span>
                    <span className="text-sm">${investment.maxInvestment.toLocaleString()}</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Projected Annual Return:</span>
                    <span className="text-xl font-bold text-green-500">
                      {investment.expectedReturn}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Est. Value after term:</span>
                    <span className="text-lg font-bold">
                      ${(investmentAmount * 1.5).toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleInvestClick}
                  className="w-full btn-primary py-3 text-lg mb-3"
                >
                  Invest ${investmentAmount.toLocaleString()}
                </button>

                <p className="text-xs text-center text-gray-500">
                  *Past performance does not guarantee future results
                </p>
              </div>

              {/* Why Invest Card */}
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 shadow-lg text-white">
                <FiInfo className="w-8 h-8 mb-3" />
                <h4 className="text-lg font-bold mb-2">Why Invest With Us?</h4>
                <ul className="space-y-2 text-sm text-white/90">
                  <li>✓ Professional fund management</li>
                  <li>✓ Diversified portfolio</li>
                  <li>✓ Regular performance updates</li>
                  <li>✓ 24/7 investor support</li>
                  <li>✓ Secure payment processing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        investment={investment}
        amount={investmentAmount}
      />
    </>
  );
};

export default InvestmentDetails