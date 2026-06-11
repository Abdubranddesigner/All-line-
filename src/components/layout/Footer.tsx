import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Send, Star, Phone, Mail, MessageSquare } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Destinations', path: '/destinations' },
    { label: 'How It Works', path: '/#how-it-works' },
    { label: 'Apply Online', path: '/apply' },
    { label: 'Contact', path: '/contact' },
    { label: 'FAQ', path: '/faq' },
  ];

  const services = [
    'Job Placement & Matching',
    'Candidate Consultation',
    'Employer Verification',
    'Document Processing',
    'Legal Contract Review',
    'Pre-Departure Training',
    'Travel Coordination',
    'Post-Arrival Support',
  ];

  return (
    <footer className="bg-dark text-white pt-16 pb-12 border-t border-white/5" aria-label="Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Column 1: Agency Brand Segment */}
          <div className="flex flex-col gap-5">
            <Logo variant="dark" />
            <p className="text-white/60 text-sm leading-relaxed mt-2">
              Ethiopia's All-Line Employment Gateway — Verified. Legal. Complete. Connecting skilled and dedicated personnel to verified employers worldwide.
            </p>
            {/* Social Icons Row */}
            <div className="flex items-center gap-4 mt-4">
              <a 
                href="https://t.me/alllineemployment" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold hover:text-white flex items-center justify-center text-white/60 transition-all duration-300"
                aria-label="Join our Telegram Channel"
              >
                <Send size={18} />
              </a>
              <a 
                href="https://facebook.com/alllineemployment" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold hover:text-white flex items-center justify-center text-white/60 transition-all duration-300"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://tiktok.com/@alllineemployment" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold hover:text-white flex items-center justify-center text-white/60 transition-all duration-300"
                aria-label="Follow our TikTok videos"
              >
                <Star size={18} />
              </a>
              <a 
                href="https://instagram.com/alllineemployment" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold hover:text-white flex items-center justify-center text-white/60 transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base tracking-wider uppercase mb-5 border-b border-white/5 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path} 
                    className="text-white/50 hover:text-gold text-sm tracking-wide transition-colors duration-200 block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="text-white font-bold text-base tracking-wider uppercase mb-5 border-b border-white/5 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.map((service, idx) => (
                <li key={idx}>
                  <Link 
                    to="/services" 
                    className="text-white/50 hover:text-gold text-sm tracking-wide transition-colors duration-200 block py-1"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase mb-5 border-b border-white/5 pb-2">
              Get In Touch
            </h4>
            <div className="flex items-start gap-3 text-white/60 text-sm">
              <Mail size={16} className="text-gold flex-shrink-0 mt-1" />
              <span className="break-all">alllineforeignemploymentagency@gmail.com</span>
            </div>
            <div className="flex items-start gap-3 text-white/60 text-sm">
              <Phone size={16} className="text-gold flex-shrink-0 mt-1" />
              <span>+251 705 446 628</span>
            </div>
            
            <div className="mt-4">
              <a
                href="https://wa.me/251705446628"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-white rounded-lg px-4 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-gold-light transition-colors duration-300 flex items-center justify-center gap-2 w-full text-center"
              >
                <MessageSquare size={16} />
                WhatsApp Us
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-white/30 text-xs">
            © 2025 All Line Foreign Employment Agency. All Rights Reserved.
          </p>
          <p className="text-white/20 text-xs tracking-wider uppercase">
            Designed by SHURUQ Enterprise
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
