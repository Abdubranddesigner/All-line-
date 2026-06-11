import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageSquare } from 'lucide-react';
import { Logo } from './Logo';
import { useScrolled } from '../../hooks/useScrolled';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolled = useScrolled(60);
  const location = useLocation();
  const { t, dir } = useLanguage();

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.services'), path: '/services' },
    { label: t('nav.destinations'), path: '/destinations' },
    { label: t('nav.apply'), path: '/apply' },
    { label: t('nav.contact'), path: '/contact' },
    { label: t('nav.faq'), path: '/faq' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || location.pathname !== '/'
            ? 'bg-navy shadow-xl py-3 border-b border-white/5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Links to "/" */}
            <Link to="/" className="flex items-center" aria-label="All Line Foreign Employment Agency Home">
              <Logo variant="dark" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-xs font-semibold uppercase tracking-widest transition-colors duration-200 outline-none focus:text-gold ${
                      isActive ? 'text-gold' : 'text-white/80 hover:text-gold'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA & Language Switcher */}
            <div className="hidden lg:flex items-center gap-4">
              <LanguageSwitcher />
              <Link to="/apply">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-gold text-white px-6 py-2.5 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors duration-300 shadow-sm cursor-pointer"
                >
                  {t('nav.applyNow')}
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Toggle & Switcher */}
            <div className="lg:hidden flex items-center gap-3">
              <LanguageSwitcher />
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="text-gold p-2 outline-none cursor-pointer focus:ring-2 focus:ring-gold/30 rounded-lg flex items-center justify-center"
                aria-label="Open Navigation Menu"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide-in */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-dark/80 z-50 pointer-events-auto"
            />

            {/* Drawer */}
            <motion.div
              initial={dir === 'rtl' ? { x: '100%' } : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={dir === 'rtl' ? { x: '100%' } : { x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 bottom-0 w-4/5 max-w-sm bg-navy z-50 px-6 py-6 flex flex-col justify-between shadow-2xl overflow-y-auto ${
                dir === 'rtl' ? 'right-0' : 'left-0'
              }`}
              aria-label="Mobile Navigation Menu"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                  <Logo variant="dark" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gold p-1 cursor-pointer focus:ring-2 focus:ring-gold/30 rounded-lg outline-none"
                    aria-label="Close Navigation Menu"
                  >
                    <X size={26} />
                  </button>
                </div>

                {/* Vertical Navigation Links */}
                <nav className="flex flex-col gap-6" aria-label="Mobile Navigation Drawer">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      className={({ isActive }) =>
                        `text-sm font-semibold uppercase tracking-widest transition-colors duration-200 outline-none pb-2 border-b border-white/5 ${
                          isActive ? 'text-gold' : 'text-white/80 hover:text-gold'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              {/* Bottom Drawer Call to Action */}
              <div className="mt-auto pt-10 pb-4 border-t border-white/5">
                <p className="text-white/50 text-xs uppercase tracking-widest mb-4">{t('footer.getInTouch')}</p>
                <a
                  href="https://wa.me/251705446628"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-4 flex items-center justify-center gap-3 font-semibold transition-colors shadow-lg text-sm"
                >
                  <MessageSquare size={18} />
                  {t('footer.whatsappUs')}
                </a>
                <Link to="/apply" className="block mt-3">
                  <button className="w-full bg-gold hover:bg-gold-light text-white rounded-xl p-4 font-bold text-sm uppercase tracking-widest transition-colors cursor-pointer">
                    {t('nav.applyNow')}
                  </button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
export default Navbar;

