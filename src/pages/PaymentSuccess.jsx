import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiDownload, FiHome, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/SEO/SEO';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  
  const investmentId = searchParams.get('investment_id');
  const amount = searchParams.get('amount');
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // Simulate verification delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Confirming your investment...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO title="Investment Successful - InvestPro" />
      
      <div className="min-h-screen pt-24 pb-12 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-2xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center"
          >
            {/* Success Icon */}
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiCheckCircle className="w-12 h-12 text-green-500" />
            </div>

            <h1 className="text-3xl font-bold mb-2">Investment Successful!</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Thank you for investing with InvestPro. Your transaction has been completed successfully.
            </p>

            {/* Transaction Details */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold mb-4">Transaction Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Investment ID:</span>
                  <span className="font-mono text-sm">{investmentId || 'INV-2025-001'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                  <span className="font-bold text-primary-500">
                    ${amount ? parseInt(amount).toLocaleString() : '10,000'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Date:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Status:</span>
                  <span className="text-green-500 font-semibold">Confirmed</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Investor:</span>
                  <span>{user?.name || 'Guest User'}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/profile?tab=investments"
                className="flex-1 btn-primary flex items-center justify-center space-x-2"
              >
                <FiTrendingUp />
                <span>View My Investments</span>
              </Link>
              <Link
                to="/investments"
                className="flex-1 btn-secondary flex items-center justify-center space-x-2"
              >
                <FiHome />
                <span>Browse More</span>
              </Link>
            </div>

            {/* Download Receipt */}
            <button
              onClick={() => window.print()}
              className="mt-6 text-primary-500 hover:text-primary-600 flex items-center justify-center space-x-2 mx-auto"
            >
              <FiDownload />
              <span>Download Receipt</span>
            </button>

            {/* Security Note */}
            <p className="mt-8 text-xs text-gray-500">
              A confirmation email has been sent to your registered email address.
              Please keep this for your records.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PaymentSuccess