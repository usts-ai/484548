import React from 'react';
import { motion } from 'framer-motion';
import type { CatalogItem } from '../data/mockData';

interface CatalogGridProps {
  items: CatalogItem[];
}

const statusConfig = {
  ok: { label: 'En stock', color: 'text-green-400', bg: 'bg-green-500/20' },
  alerte: { label: 'Stock bas', color: 'text-amber-400', bg: 'bg-amber-500/20' },
  rupture: { label: 'Rupture', color: 'text-red-400', bg: 'bg-red-500/20' },
};

const CatalogGrid: React.FC<CatalogGridProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => {
        const status = statusConfig[item.statut];
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <div className="relative h-40 overflow-hidden sm:h-44">
              <motion.img
                src={item.image}
                alt={item.nom}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1419] via-transparent to-transparent" />
              <span className={`absolute right-3 top-3 rounded-full px-2 py-0.5 text-xs font-semibold ${status.bg} ${status.color}`}>
                {status.label}
              </span>
            </div>
            <div className="p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#4A90E2]">
                {item.categorie}
              </p>
              <h4 className="mt-1 text-base font-bold text-white group-hover:text-[#4A90E2] transition-colors">
                {item.nom}
              </h4>
              <p className="mt-1 text-xs text-gray-500">{item.reference}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold text-white">
                  {item.stock.toLocaleString('fr-FR')}{' '}
                  <span className="text-sm font-normal text-gray-400">{item.unite}</span>
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-lg bg-[#4A90E2]/20 px-3 py-1.5 text-xs font-semibold text-[#4A90E2] transition-colors hover:bg-[#4A90E2]/30"
                >
                  Détails
                </motion.button>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default CatalogGrid;
