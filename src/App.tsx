import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Destinations } from './pages/Destinations';
import { Apply } from './pages/Apply';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-off-white font-sans text-navy antialiased">
            
            {/* Skip link for keyboard accessibility */}
            <a 
              href="#main-content" 
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-gold text-white px-4 py-2 rounded-lg font-bold z-100 shadow-xl border border-gold-light outline-none"
            >
              Skip to Main Content
            </a>

            {/* Sticky and responsive Header Navbar */}
            <Navbar />

            {/* Routing Center Stage */}
            <div className="flex-grow" id="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/apply" element={<Apply />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
              </Routes>
            </div>

            {/* Persistent multi-column Footer */}
            <Footer />
            
          </div>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}

