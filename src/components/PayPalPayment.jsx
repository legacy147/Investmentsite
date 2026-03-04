import { useState } from 'react';
import { FaPaypal } from 'react-icons/fa';

const PayPalPayment = ({ investment, amount }) => {
  const [loading, setLoading] = useState(false);

  // Generate PayPal payment link - get these from your PayPal dashboard
  const getPayPalLink = () => {
    // Replace with your actual PayPal payment links
    const paypalLinks = {
      'tech-fund': 'https://www.paypal.com/ncp/payment/ABCD1234',
      'real-estate': 'https://www.paypal.com/ncp/payment/EFGH5678',
      'green-energy': 'https://www.paypal.com/ncp/payment/IJKL9012',
    };

    return paypalLinks[investment.id] || paypalLinks['tech-fund'];
  };

  const handlePayment = () => {
    setLoading(true);
    const paypalLink = getPayPalLink();
    
    // Add amount as parameter if supported
    const url = new URL(paypalLink);
    url.searchParams.append('amount', amount);
    
    window.open(url.toString(), '_blank');
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
      <h3 className="text-xl font-bold mb-4">Pay with PayPal</h3>
      
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600 dark:text-gray-400">Investment Amount:</span>
          <span className="font-bold text-[#0070ba]">${amount.toLocaleString()}</span>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            You'll be redirected to PayPal's secure payment page to complete your investment.
          </p>
        </div>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-[#0070ba] hover:bg-[#003087] text-white font-semibold py-3 px-8 rounded-lg 
                 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        <FaPaypal className="w-5 h-5" />
        <span>{loading ? 'Redirecting...' : 'Pay with PayPal'}</span>
      </button>

      <p className="text-xs text-center text-gray-500 mt-4">
        Secure payment processed by PayPal. You can use your PayPal balance or credit card.
      </p>
    </div>
  );
};

export default PayPalPayment