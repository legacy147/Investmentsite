import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const InvestmentCalculator = ({ investment }) => {
  const [years, setYears] = useState(5);
  
  // Generate projection data
  const generateProjection = () => {
    const data = [];
    const baseReturn = parseFloat(investment.expectedReturn) / 100;
    
    for (let i = 1; i <= years; i++) {
      data.push({
        year: `Year ${i}`,
        value: 10000 * Math.pow(1 + baseReturn, i),
      });
    }
    return data;
  };

  const data = generateProjection();

  return (
    <div className="w-full h-full">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="font-semibold">Growth Projection (${years} years)</h3>
        <select
          value={years}
          onChange={(e) => setYears(parseInt(e.target.value))}
          className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg 
                   bg-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {[3, 5, 10].map(num => (
            <option key={num} value={num}>{num} Years</option>
          ))}
        </select>
      </div>
      
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="year" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" tickFormatter={(value) => `$${value.toLocaleString()}`} />
          <Tooltip
            formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
            contentStyle={{
              backgroundColor: '#1F2937',
              border: 'none',
              borderRadius: '0.5rem',
              color: '#F9FAFB',
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#4f46e5"
            strokeWidth={2}
            dot={{ r: 4, fill: '#4f46e5' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvestmentCalculator