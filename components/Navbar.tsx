
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Meet the Team', path: '/team' },
    { name: 'Blog', path: '/blog' },
    { name: 'Book Appointment', path: '/book' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3" aria-label="Primary Navigation">
      <div className="max-w-7xl mx-auto glass rounded-2xl shadow-lg border border-teal-100 flex items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2 rounded-lg p-1 focus-visible:ring-2 focus-visible:ring-teal-500" aria-label="Celestial Dental Centre Home">
          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl" aria-hidden="true">C</div>
          <span className="font-bold text-teal-800 text-lg hidden sm:block">Celestial Dental</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              aria-current={location.pathname === link.path ? 'page' : undefined}
              className={`font-medium transition-colors focus-visible:text-teal-600 ${location.pathname === link.path ? 'text-teal-600' : 'text-slate-600 hover:text-teal-500'}`}
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" aria-current={location.pathname === '/dashboard' ? 'page' : undefined} className="glass-dark px-4 py-2 rounded-full text-teal-700 font-semibold border border-teal-200 focus-visible:ring-2 focus-visible:ring-teal-500">
                Dashboard
              </Link>
              <button 
                onClick={onLogout} 
                className="text-sm text-slate-500 hover:text-red-500 focus-visible:text-red-500 focus-visible:outline-none"
                aria-label="Log out of your account"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="bg-teal-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-700 transition-all shadow-md focus-visible:ring-2 focus-visible:ring-teal-500">
              Login
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-teal-800 p-2 rounded-lg focus-visible:ring-2 focus-visible:ring-teal-500" 
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        id="mobile-menu"
        className={`md:hidden mt-2 glass rounded-2xl p-4 shadow-xl border border-teal-50 transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}
      >
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              aria-current={location.pathname === link.path ? 'page' : undefined}
              className="text-slate-600 font-medium px-4 py-2 rounded-lg hover:bg-teal-50 focus-visible:bg-teal-50"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <Link to="/dashboard" className="bg-teal-50 text-teal-700 font-bold px-4 py-2 rounded-lg" onClick={() => setIsOpen(false)}>
              Dashboard
            </Link>
          ) : (
            <Link to="/auth" className="bg-teal-600 text-white font-bold px-4 py-2 rounded-lg text-center" onClick={() => setIsOpen(false)}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
