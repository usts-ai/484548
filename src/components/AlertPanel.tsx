import React from 'react';
import { motion } from 'framer-motion';
import type { AlertItem } from '../data/mockData';

interface AlertPanelProps {
  alerts: AlertItem[];
  compact?: boolean;
}

const priorityStyles = {
  haute: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
  moyenne: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  basse: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
};

const AlertPanel: React.FC<AlertPanelProps> = ({ alerts, compact = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Alertes de rupture</h3>
        <motion.span
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400"
        >
          {alerts.length} actives
        </motion.span>
      </div>
      <div className={`space-y-3 ${compact ? 'max-h-80 overflow-y-auto' : ''}`}>
        {alerts.map((alert, index) => {
          const style = priorityStyles[alert.priorite];
          const percent = Math.round((alert.stockActuel / alert.seuilMin) * 100);
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}
              className="rounded-xl border border-white/5 bg-white/5 p-3 sm:p-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{alert.article}</p>
                  <p className="text-xs text-gray-400">{alert.categorie}</p>
                </div>
                <span className={`self-start rounded-full border px-2 py-0.5 text-xs font-medium ${style.bg} ${style.text} ${style.border}`}>
                  {alert.priorite}
                </span>
              </div>
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-xs text-gray-400">
                  <span>
                    Stock : {alert.stockActuel} / seuil {alert.seuilMin}
                  </span>
                  <span>{percent}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background:
                        alert.priorite === 'haute'
                          ? 'linear-gradient(90deg, #FF5252, #E2725B)'
                          : alert.priorite === 'moyenne'
                          ? 'linear-gradient(90deg, #FFB74D, #FF9800)'
                          : 'linear-gradient(90deg, #4A90E2, #40E0D0)',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(percent, 100)}%` }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AlertPanel;
