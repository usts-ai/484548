import React from 'react';
import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'Support technique', href: '#' },
  { label: 'Documentation', href: '#' },
];

const socialLinks = [
  { label: 'LinkedIn', icon: 'in' },
  { label: 'Twitter', icon: 'X' },
  { label: 'YouTube', icon: '▶' },
];

const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mt-auto border-t border-white/10 bg-[#0a0e13]/80 backdrop-blur-xl"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-[#4A90E2]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-40 w-40 rounded-full bg-[#355E3B]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#4A90E2] to-[#355E3B]">
                <span className="text-xs font-black text-white">IS</span>
              </div>
              <span className="text-sm font-bold text-white">IndusStock</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-gray-500">
              Solution de gestion des stocks pour PME industrielles. Remplacez Excel par une plateforme moderne et traçable.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Liens utiles</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: '#4A90E2' }}
                    className="inline-block text-sm text-gray-500 transition-colors hover:text-[#4A90E2]"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <motion.li whileHover={{ x: 4 }} className="cursor-default">
                contact@indusstock.fr
              </motion.li>
              <motion.li whileHover={{ x: 4 }} className="cursor-default">
                +33 4 78 00 00 00
              </motion.li>
              <motion.li whileHover={{ x: 4 }} className="cursor-default">
                Lyon, France
              </motion.li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Réseaux sociaux</h4>
            <div className="mt-3 flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-gray-400 transition-colors hover:border-[#4A90E2]/50 hover:text-[#4A90E2]"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="my-6 h-px origin-left bg-gradient-to-r from-transparent via-[#4A90E2]/40 to-transparent"
        />

        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-gray-600">
            © 2026 IndusStock — Tous droits réservés
          </p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-xs text-gray-600"
          >
            Version démo — Données simulées
          </motion.p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
