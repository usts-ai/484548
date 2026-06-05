import React from 'react';
import { motion } from 'framer-motion';
import type { StatItem } from '../data/mockData';

interface StatCardProps {
  stat: StatItem;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, index }) => {
  const trendColor =
    stat.trend === 'up' ? '#4CAF50' : stat.trend === 'down' ? '#FF5252' : '#7D7D7D';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div
        className="absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: stat.color }}
      />
      <div className="relative z-10">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400 sm:text-sm">
          {stat.label}
        </p>
        <motion.p
          className="mt-2 text-2xl font-bold text-white sm:text-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + index * 0.1 }}
        >
          {stat.value}
        </motion.p>
        <div className="mt-3 flex items-center gap-2">
          <span
            className="rounded-full px-2 py-0.5 text-xs font-semibold"
            style={{ backgroundColor: `${trendColor}22`, color: trendColor }}
          >
            {stat.change}
          </span>
          <span className="text-xs text-gray-500">vs mois dernier</span>
        </div>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-1 rounded-full"
        style={{ backgroundColor: stat.color }}
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
      />
    </motion.div>
  );
};

export default StatCard;
