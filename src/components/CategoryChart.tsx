import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { StockLevel } from '../data/mockData';

interface CategoryChartProps {
  data: StockLevel[];
}

const COLORS = ['#4A90E2', '#355E3B', '#D2B48C', '#7D7D7D', '#E2725B'];

const CategoryChart: React.FC<CategoryChartProps> = ({ data }) => {
  const chartData = data.map((item) => ({
    ...item,
    taux: Math.round((item.stock / item.capacite) * 100),
  }));

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <h3 className="mb-4 text-lg font-bold text-white">Niveau par catégorie</h3>
      <div className="h-56 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
            <XAxis type="number" domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
            <YAxis
              type="category"
              dataKey="nom"
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a2332',
                border: '1px solid #ffffff20',
                borderRadius: '12px',
                fontSize: '12px',
              }}
              formatter={(value) => [`${value ?? 0}%`, 'Taux de remplissage']}
            />
            <Bar dataKey="taux" radius={[0, 8, 8, 0]} animationDuration={1200}>
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default CategoryChart;
