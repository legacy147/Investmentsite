import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { stats } from '../../data/investments';

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const statItems = [
    { label: 'Total Investors', value: stats.totalInvestors, suffix: '+' },
    { label: 'Total Invested', value: stats.totalInvested, prefix: '$', format: true },
    { label: 'Average Return', value: stats.averageReturn, suffix: '%' },
    { label: 'Active Funds', value: stats.activeInvestments },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto container-padding">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statItems.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                {stat.prefix && <span>{stat.prefix}</span>}
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    {...(stat.format && {
                      formattingFn: (value) => {
                        if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M';
                        if (value >= 1000) return (value / 1000).toFixed(1) + 'K';
                        return value.toString();
                      }
                    })}
                  />
                ) : 0}
                {stat.suffix && <span>{stat.suffix}</span>}
              </div>
              <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats