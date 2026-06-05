import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { ChartPoint } from '../data/mockData';

interface StockChartProps {
  data: ChartPoint[];
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name: string; color: string }[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-[#1a2332]/95 px-4 py-3 shadow-xl backdrop-blur-md">
      <p className="mb-2 text-sm font-semibold text-white">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
          {entry.name === 'entrees' ? 'Entrées' : 'Sorties'} : {entry.value}
        </p>
      ))}
    </div>
  );
};

const StockChart: React.FC<StockChartProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-bold text-white">Flux de stock mensuel</h3>
        <span className="text-xs text-gray-400">Entrées vs sorties</span>
      </div>
      <div className="h-56 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorEntrees" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#4A90E2" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorSorties" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E2725B" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#E2725B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis dataKey="mois" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (value === 'entrees' ? 'Entrées' : 'Sorties')}
              wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }}
            />
            <Area
              type="monotone"
              dataKey="entrees"
              stroke="#4A90E2"
              strokeWidth={2}
              fill="url(#colorEntrees)"
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="sorties"
              stroke="#E2725B"
              strokeWidth={2}
              fill="url(#colorSorties)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default StockChart;
