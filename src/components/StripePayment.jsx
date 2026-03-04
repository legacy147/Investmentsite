// src/components/StripePayment.jsx
import { useState } from 'react';
import { getStripe } from '../utils/Stripe.jsx';
import { FiCreditCard, FiLoader, FiAlertCircle } from 'react-icons/fi';

const StripePayment = ({ investment, amount, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY) {
    return (
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <FiAlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-800 dark:text-yellow-300">Stripe Configuration Missing</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
              Please add your Stripe publishable key to the .env file
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    setLoading(true);
    setError('');

    try {
      const stripe = await getStripe();
      
      if (!stripe) {
        throw new Error('Stripe failed to initialize');
      }

      const { error } = await stripe.redirectToCheckout({
        lineItems: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: investment.title,
                description: investment.description.substring(0, 100),
              },
              unit_amount: amount * 100,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        successUrl: `${window.location.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/investments`,
        customerEmail: prompt('Enter your email for receipt:') || '',
      });

      if (error) {
        setError(error.message);
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
      <h3 className="text-xl font-bold mb-4">Pay with Stripe</h3>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600 dark:text-gray-400">Investment Amount:</span>
          <span className="font-bold text-primary-500">${amount.toLocaleString()}</span>
        </div>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full btn-primary flex items-center justify-center space-x-2 py-3 disabled:opacity-50"
      >
        {loading ? (
          <>
            <FiLoader className="animate-spin" />
            <span>Redirecting...</span>
          </>
        ) : (
          <>
            <FiCreditCard />
            <span>Pay with Credit Card</span>
          </>
        )}
      </button>
    </div>
  );
};

export default StripePayment