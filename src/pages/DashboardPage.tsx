import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import StockChart from '../components/StockChart';
import CategoryChart from '../components/CategoryChart';
import AlertPanel from '../components/AlertPanel';
import MovementTable from '../components/MovementTable';
import CatalogGrid from '../components/CatalogGrid';
import {
  stats,
  movements,
  alerts,
  catalog,
  monthlyData,
  stockLevels,
  type DashboardSection,
} from '../data/mockData';

const sectionTitles: Record<DashboardSection, { title: string; subtitle: string }> = {
  overview: {
    title: 'Tableau de bord',
    subtitle: 'Vue synthétique de votre activité stock en temps réel',
  },
  catalogue: {
    title: "Catalogue d'articles",
    subtitle: 'Gérez vos références industrielles et leurs caractéristiques',
  },
  mouvements: {
    title: 'Mouvements de stock',
    subtitle: 'Historique traçable des entrées et sorties',
  },
  alertes: {
    title: "Centre d'alertes",
    subtitle: 'Surveillance proactive des ruptures et seuils critiques',
  },
};

const DashboardPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<DashboardSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 300], [0, 80]);
  const heroOpacity = useTransform(scrollY, [0, 200], [1, 0.3]);

  const current = sectionTitles[activeSection];

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1419] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#4A90E2]/8 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-[#355E3B]/8 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D2B48C]/5 blur-3xl" />
      </div>

      <Header
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="relative flex flex-1">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 overflow-x-hidden">
          <motion.section
            style={{ y: heroY, opacity: heroOpacity }}
            className="relative overflow-hidden border-b border-white/5"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1600&h=600&fit=crop"
                alt="Usine industrielle"
                className="h-full w-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419] via-[#0f1419]/90 to-[#0f1419]/70" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-block rounded-full border border-[#4A90E2]/30 bg-[#4A90E2]/10 px-3 py-1 text-xs font-semibold text-[#4A90E2]"
                >
                  PME Industrielle — Gestion des stocks
                </motion.span>

                <motion.h1
                  className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <span className="bg-gradient-to-r from-white via-white to-[#4A90E2] bg-clip-text text-transparent">
                    {current.title}
                  </span>
                </motion.h1>

                <motion.p
                  className="mt-3 max-w-xl text-sm text-gray-400 sm:text-base"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {current.subtitle}
                </motion.p>

                <motion.div
                  className="mt-6 flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(74,144,226,0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#355E3B] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#4A90E2]/20"
                  >
                    Nouveau mouvement
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm"
                  >
                    Exporter CSV
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>

          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              {activeSection === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat, i) => (
                      <StatCard key={stat.id} stat={stat} index={i} />
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                      <StockChart data={monthlyData} />
                    </div>
                    <AlertPanel alerts={alerts} compact />
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <CategoryChart data={stockLevels} />
                    <MovementTable movements={movements.slice(0, 4)} />
                  </div>
                </motion.div>
              )}

              {activeSection === 'catalogue' && (
                <motion.div
                  key="catalogue"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-400">
                        {catalog.length} articles référencés
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Tous', 'Roulements', 'Transmission', 'Fixations'].map((filter, i) => (
                        <motion.button
                          key={filter}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                            i === 0
                              ? 'bg-[#4A90E2]/20 text-[#4A90E2] border border-[#4A90E2]/30'
                              : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white'
                          }`}
                        >
                          {filter}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <CatalogGrid items={catalog} />
                </motion.div>
              )}

              {activeSection === 'mouvements' && (
                <motion.div
                  key="mouvements"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                      { label: 'Entrées ce mois', value: '540', color: '#4CAF50' },
                      { label: 'Sorties ce mois', value: '490', color: '#E2725B' },
                      { label: 'Solde net', value: '+50', color: '#4A90E2' },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                      >
                        <p className="text-xs text-gray-400">{item.label}</p>
                        <p className="mt-1 text-2xl font-bold" style={{ color: item.color }}>
                          {item.value}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                  <StockChart data={monthlyData} />
                  <MovementTable movements={movements} />
                </motion.div>
              )}

              {activeSection === 'alertes' && (
                <motion.div
                  key="alertes"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                      { label: 'Priorité haute', count: 2, color: '#FF5252' },
                      { label: 'Priorité moyenne', count: 1, color: '#FFB74D' },
                      { label: 'Priorité basse', count: 1, color: '#4A90E2' },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <p className="text-xs text-gray-400">{item.label}</p>
                          <p className="text-xl font-bold text-white">{item.count}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <AlertPanel alerts={alerts} />
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <CategoryChart data={stockLevels} />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="overflow-hidden rounded-2xl border border-white/10"
                    >
                      <img
                        src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=400&fit=crop"
                        alt="Logistique industrielle"
                        className="h-48 w-full object-cover sm:h-full"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardPage;
