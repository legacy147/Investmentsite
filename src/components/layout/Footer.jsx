import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FiTrendingUp className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-display font-bold text-primary-500">
                LEGACY
              </span>
            </div>
            <p className="text-gray-400">
              Professional investment solutions for building long-term wealth through diversified portfolios and expert management.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-primary-500">Home</Link></li>
              <li><Link to="/investments" className="text-gray-400 hover:text-primary-500">Investments</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary-500">About Us</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-primary-500">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary-500">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Investment Types</h3>
            <ul className="space-y-2">
              <li><Link to="/investments?category=tech" className="text-gray-400 hover:text-primary-500">Tech Growth Fund</Link></li>
              <li><Link to="/investments?category=realestate" className="text-gray-400 hover:text-primary-500">Real Estate Fund</Link></li>
              <li><Link to="/investments?category=green" className="text-gray-400 hover:text-primary-500">Green Energy</Link></li>
              <li><Link to="/investments?category=bonds" className="text-gray-400 hover:text-primary-500">Bond Fund</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiMapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                <span className="text-gray-400">123 Wall Street, Lagos-island,  10005</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-primary-500" />
                <a href="tel:+12125551234" className="text-gray-400 hover:text-primary-500">
                  +1 (212) 555-1234
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-primary-500" />
                <a href="mailto:legacypro@gmail.com" className="text-gray-400 hover:text-primary-500">
                legacypro@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Vybz-Trader. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link to="/privacy" className="text-sm hover:text-primary-500">Privacy Policy</Link>
            <Link to="/terms" className="text-sm hover:text-primary-500">Terms of Service</Link>
            <Link to="/disclaimer" className="text-sm hover:text-primary-500">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer