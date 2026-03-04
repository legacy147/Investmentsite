import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCreditCard, FiLock, FiCheckCircle } from 'react-icons/fi';
import { FaPaypal } from 'react-icons/fa';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentModal = ({ isOpen, onClose, investment, amount }) => {
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(1); // 1: select method, 2: confirm, 3: success
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleStripePayment = async () => {
    setProcessing(true);
    
    try {
      const stripe = await stripePromise;
      
      const { error } = await stripe.redirectToCheckout({
        lineItems: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: investment.title,
                description: `Investment in ${investment.title}`,
              },
              unit_amount: amount * 100,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        successUrl: `${window.location.origin}/payment-success?investment_id=${investment.id}&amount=${amount}`,
        cancelUrl: `${window.location.origin}/investment/${investment.id}`,
        customerEmail: prompt('Enter your email for receipt:') || '',
      });

      if (error) {
        console.error('Payment error:', error);
        setProcessing(false);
      }
    } catch (err) {
      console.error('Payment failed:', err);
      setProcessing(false);
    }
  };

  const handlePayPalPayment = () => {
    setProcessing(true);
    
    // PayPal payment links - replace with your actual PayPal payment links
    const paypalLinks = {
      'tech-fund': 'https://www.paypal.com/ncp/payment/ABCD1234',
      'real-estate-fund': 'https://www.paypal.com/ncp/payment/EFGH5678',
      'green-energy': 'https://www.paypal.com/ncp/payment/IJKL9012',
    };

    const paypalLink = paypalLinks[investment.id] || paypalLinks['tech-fund'];
    window.open(`${paypalLink}?amount=${amount}`, '_blank');
    
    setStep(3);
    setProcessing(false);
  };

  const handlePayment = () => {
    if (paymentMethod === 'stripe') {
      handleStripePayment();
    } else {
      handlePayPalPayment();
    }
  };

  const handleContinue = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      handlePayment();
    }
  };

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
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-10 max-w-2xl mx-auto bg-white dark:bg-gray-800 
                     rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="relative p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold">Complete Your Investment</h2>
              <button
                onClick={onClose}
                className="absolute right-6 top-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="px-6 pt-6">
              <div className="flex items-center justify-between mb-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                      ${i < step ? 'bg-green-500 text-white' : 
                        i === step ? 'bg-primary-500 text-white' : 
                        'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}
                    >
                      {i < step ? <FiCheckCircle className="w-4 h-4" /> : i}
                    </div>
                    {i < 3 && (
                      <div className={`w-16 h-1 mx-2 rounded
                        ${i < step ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'}`} 
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 px-1">
                <span>Select Method</span>
                <span>Confirm</span>
                <span>Complete</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Step 1: Select Payment Method */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-semibold mb-4">Choose Payment Method</h3>
                  
                  <button
                    onClick={() => setPaymentMethod('stripe')}
                    className={`w-full p-4 border-2 rounded-xl flex items-center space-x-4 transition-all
                      ${paymentMethod === 'stripe' 
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'}`}
                  >
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                      <FiCreditCard className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold">Credit / Debit Card</p>
                      <p className="text-sm text-gray-500">Pay securely with Stripe</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 
                      ${paymentMethod === 'stripe' 
                        ? 'border-primary-500 bg-primary-500' 
                        : 'border-gray-300'}`}
                    />
                  </button>

                  <button
                    onClick={() => setPaymentMethod('paypal')}
                    className={`w-full p-4 border-2 rounded-xl flex items-center space-x-4 transition-all
                      ${paymentMethod === 'paypal' 
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'}`}
                  >
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                      <FaPaypal className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold">PayPal</p>
                      <p className="text-sm text-gray-500">Pay with PayPal account or card</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 
                      ${paymentMethod === 'paypal' 
                        ? 'border-primary-500 bg-primary-500' 
                        : 'border-gray-300'}`}
                    />
                  </button>
                </div>
              )}

              {/* Step 2: Confirm Investment */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h4 className="font-semibold mb-3">Investment Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Fund:</span>
                        <span className="font-medium">{investment.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                        <span className="font-bold text-primary-500">${amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Term:</span>
                        <span>{investment.termLength}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Expected Return:</span>
                        <span className="text-green-500">{investment.expectedReturn}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-1"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        I confirm that I have read and agree to the{' '}
                        <a href="#" className="text-primary-500 hover:underline">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="text-primary-500 hover:underline">Investment Agreement</a>
                      </span>
                    </label>

                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        I understand that investments involve risk and past performance doesn't guarantee future returns
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 3: Success */}
              {step === 3 && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiCheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Investment Initiated!</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Please complete the payment in the new window that opened.
                  </p>
                  <p className="text-sm text-gray-500">
                    Once payment is confirmed, your investment will appear in your portfolio.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <FiLock />
                  <span>Secure Payment</span>
                </div>
                <div className="flex space-x-3">
                  {step < 3 && (
                    <>
                      {step > 1 && (
                        <button
                          onClick={() => setStep(step - 1)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          Back
                        </button>
                      )}
                      <button
                        onClick={handleContinue}
                        disabled={processing || (step === 2 && !agreedToTerms)}
                        className="btn-primary px-6 py-2 disabled:opacity-50"
                      >
                        {processing ? 'Processing...' : step === 1 ? 'Continue' : step === 2 ? 'Pay Now' : 'Done'}
                      </button>
                    </>
                  )}
                  {step === 3 && (
                    <button
                      onClick={onClose}
                      className="btn-primary px-6 py-2"
                    >
                      Done
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal