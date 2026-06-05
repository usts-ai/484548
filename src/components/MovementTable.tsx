import React from 'react';
import { motion } from 'framer-motion';
import type { StockMovement } from '../data/mockData';

interface MovementTableProps {
  movements: StockMovement[];
}

const MovementTable: React.FC<MovementTableProps> = ({ movements }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <div className="border-b border-white/10 p-4 sm:p-6">
        <h3 className="text-lg font-bold text-white">Historique des mouvements</h3>
        <p className="text-xs text-gray-400">Traçabilité complète des entrées et sorties</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-white/5 text-left text-xs uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3 sm:px-6">Article</th>
              <th className="px-4 py-3 sm:px-6">Type</th>
              <th className="px-4 py-3 sm:px-6">Quantité</th>
              <th className="px-4 py-3 sm:px-6">Date</th>
              <th className="px-4 py-3 sm:px-6">Utilisateur</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((mv, index) => (
              <motion.tr
                key={mv.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                className="border-b border-white/5 transition-colors"
              >
                <td className="px-4 py-3 text-sm text-white sm:px-6">{mv.article}</td>
                <td className="px-4 py-3 sm:px-6">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      mv.type === 'entree'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {mv.type === 'entree' ? 'Entrée' : 'Sortie'}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-medium text-white sm:px-6">
                  {mv.type === 'entree' ? '+' : '-'}
                  {mv.quantite}
                </td>
                <td className="px-4 py-3 text-xs text-gray-400 sm:px-6">{mv.date}</td>
                <td className="px-4 py-3 text-sm text-gray-300 sm:px-6">{mv.utilisateur}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default MovementTable;
