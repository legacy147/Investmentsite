import React, { createContext, useState, useContext } from 'react';
import { investments as mockInvestments } from '../data/Investments';
import { useAuth } from './AuthContext';

const InvestmentContext = createContext();

export const useInvestments = () => {
  const context = useContext(InvestmentContext);
  if (!context) throw new Error('useInvestments must be used within InvestmentProvider');
  return context;
};

export const InvestmentProvider = ({ children }) => {
  const { user } = useAuth();
  const [investments] = useState(mockInvestments);
  const [userInvestments, setUserInvestments] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    minInvestment: '',
    maxInvestment: '',
    riskLevel: '',
  });
  const [sortBy, setSortBy] = useState('featured');

  // Add investment to user's portfolio
  const addUserInvestment = (investment, amount, paymentMethod) => {
    const newInvestment = {
      id: Date.now().toString(),
      investmentId: investment.id,
      title: investment.title,
      amount: amount,
      date: new Date().toISOString(),
      status: 'active',
      expectedReturn: investment.expectedReturn,
      paymentMethod: paymentMethod,
      transactions: [
        {
          id: Date.now(),
          type: 'deposit',
          amount: amount,
          date: new Date().toISOString(),
          status: 'completed'
        }
      ]
    };
    
    setUserInvestments(prev => [...prev, newInvestment]);
    
    // Store in localStorage
    const allUserInvestments = JSON.parse(localStorage.getItem('userInvestments') || '[]');
    localStorage.setItem('userInvestments', JSON.stringify([...allUserInvestments, newInvestment]));
    
    return newInvestment;
  };

  // Get user's investments
  const getUserInvestments = () => {
    if (!user) return [];
    const stored = localStorage.getItem('userInvestments');
    return stored ? JSON.parse(stored) : [];
  };

  const getFilteredInvestments = () => {
    return investments
      .filter(inv => {
        if (filters.category && inv.category !== filters.category) return false;
        if (filters.riskLevel && inv.riskLevel !== filters.riskLevel) return false;
        if (filters.minInvestment && inv.minInvestment < filters.minInvestment) return false;
        if (filters.maxInvestment && inv.maxInvestment > filters.maxInvestment) return false;
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'return-high':
            return parseFloat(b.expectedReturn) - parseFloat(a.expectedReturn);
          case 'return-low':
            return parseFloat(a.expectedReturn) - parseFloat(b.expectedReturn);
          case 'min-low':
            return a.minInvestment - b.minInvestment;
          case 'featured':
          default:
            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        }
      });
  };

  return (
    <InvestmentContext.Provider value={{
      investments,
      userInvestments: getUserInvestments(),
      filters,
      setFilters,
      sortBy,
      setSortBy,
      getFilteredInvestments,
      addUserInvestment,
    }}>
      {children}
    </InvestmentContext.Provider>
  );
};