import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DashboardSection } from '../data/mockData';

interface HeaderProps {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
  onMenuToggle: () => void;
}

const navLinks: { id: DashboardSection; label: string }[] = [
  { id: 'overview', label: 'Tableau de bord' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'mouvements', label: 'Mouvements' },
  { id: 'alertes', label: 'Alertes' },
];

const Header: React.FC<HeaderProps> = ({ activeSection, onSectionChange, onMenuToggle }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0f1419]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onMenuToggle}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
            aria-label="Menu"
          >
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#355E3B]">
              <span className="text-sm font-black text-white">IS</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white">IndusStock</p>
              <p className="text-[10px] text-gray-500">Gestion industrielle</p>
            </div>
          </motion.div>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <motion.button
              key={link.id}
              onClick={() => onSectionChange(link.id)}
              className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === link.id ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
              whileHover={{ y: -1 }}
            >
              {activeSection === link.id && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-lg bg-[#4A90E2]/20 border border-[#4A90E2]/30"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white sm:h-10 sm:w-10"
              aria-label="Recherche"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </motion.button>
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-64 rounded-xl border border-white/10 bg-[#1a2332] p-3 shadow-2xl sm:w-72"
                >
                  <input
                    type="text"
                    placeholder="Rechercher un article..."
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-[#4A90E2]/50"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white sm:h-10 sm:w-10"
              aria-label="Notifications"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white"
              >
                3
              </motion.span>
            </motion.button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-12 w-72 rounded-xl border border-white/10 bg-[#1a2332] p-3 shadow-2xl"
                >
                  <p className="mb-2 text-xs font-semibold uppercase text-gray-500">Notifications</p>
                  {['Rupture SKF 6205', 'Stock bas courroie B68', 'Réappro graisse EP2'].map((n, i) => (
                    <motion.div
                      key={n}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-lg p-2 text-sm text-gray-300 hover:bg-white/5"
                    >
                      {n}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#D2B48C] to-[#4A90E2] text-xs font-bold text-white sm:flex sm:h-10 sm:w-10"
          >
            AD
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
