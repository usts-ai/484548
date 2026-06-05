import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DashboardSection } from '../data/mockData';

interface SidebarProps {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
  isOpen: boolean;
  onClose: () => void;
}

const menuItems: { id: DashboardSection; label: string; icon: string }[] = [
  { id: 'overview', label: "Vue d'ensemble", icon: '◉' },
  { id: 'catalogue', label: 'Catalogue', icon: '▣' },
  { id: 'mouvements', label: 'Mouvements', icon: '⇅' },
  { id: 'alertes', label: 'Alertes', icon: '⚠' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange, isOpen, onClose }) => {
  const handleClick = (section: DashboardSection) => {
    onSectionChange(section);
    onClose();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-[280px] flex-col border-r border-white/10 bg-[#0f1419]/95 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-white/10 px-6 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#355E3B]">
            <span className="text-sm font-black text-white">IS</span>
          </div>
          <p className="text-sm font-bold text-white">IndusStock</p>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-gray-500">
            Navigation
          </p>
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleClick(item.id)}
              className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                activeSection === item.id
                  ? 'bg-[#4A90E2]/20 text-white border border-[#4A90E2]/30'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="sidebar-dot"
                  className="ml-auto h-2 w-2 rounded-full bg-[#4A90E2]"
                />
              )}
            </motion.button>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="overflow-hidden rounded-xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd90c14b7?w=400&h=200&fit=crop"
              alt="Entrepôt industriel"
              className="h-24 w-full object-cover"
            />
            <div className="bg-white/5 p-3">
              <p className="text-xs font-semibold text-white">Site principal</p>
              <p className="text-[10px] text-gray-500">Lyon — Zone industrielle</p>
            </div>
          </motion.div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
