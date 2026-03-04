import { useState } from 'react';
import { getStripe } from '../utils/stripe';
import { FiCreditCard, FiLoader } from 'react-icons/fi';

const PaymentButton = ({ investment, amount, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async () => {
    setLoading(true);
    setError('');

    try {
      const stripe = await getStripe();
      
      if (!stripe) {
        throw new Error('Stripe failed to initialize');
      }

      // Redirect to Stripe Checkout
      const { error } = await stripe.redirectToCheckout({
        lineItems: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: investment.title,
                description: investment.description.substring(0, 100),
              },
              unit_amount: amount * 100, // Stripe uses cents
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
      <h3 className="text-xl font-bold mb-4">Complete Your Investment</h3>
      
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
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            You'll be redirected to Stripe's secure payment page to complete your investment.
          </p>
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

      <p className="text-xs text-center text-gray-500 mt-4">
        🔒 Secure payment powered by Stripe. We never store your card details.
      </p>
    </div>
  );
};

export default PaymentButton