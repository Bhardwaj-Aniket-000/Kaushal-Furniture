import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import Logo from '../assets/Logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-xl sticky top-0 z-50 animate-fade-in">
      {/* Top Bar */}
      <div 
        className="text-white py-2.5 relative overflow-hidden"
        style={{ 
          background: `linear-gradient(to right, var(--color-header-bg), var(--color-secondary), var(--color-header-bg))` 
        }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-20 animate-shimmer"></div>
        <div className="container mx-auto px-4 flex justify-between items-center text-sm relative z-10">
          <div className="flex items-center gap-4">
            <a href="tel:+918307477229" className="flex items-center gap-1.5 hover:opacity-80 transition-all duration-300 hover:scale-105 transform">
              <Phone size={14} className="animate-pulse-slow" />
              <span className="font-medium">+91-8307477229</span>
            </a>
            <span className="hidden md:inline opacity-70">|</span>
            <span className="hidden md:inline opacity-90">Mon-Sat: 9:00 AM - 6:00 PM</span>
          </div>
          <a
            href="https://wa.me/918307477229"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:opacity-80 transition-all duration-300 hover:scale-110 transform"
          >
            <MessageCircle size={14} className="animate-pulse-slow" />
            <span className="font-medium">WhatsApp Us</span>
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="group">
            <img 
              src={Logo} 
              alt="Kaushal School Furniture" 
              className="h-18 w-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-semibold transition-all duration-300 relative group text-slate-700"
                style={{
                  color: isActive(link.path) ? 'var(--color-primary)' : undefined
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                onMouseLeave={(e) => !isActive(link.path) && (e.currentTarget.style.color = '#334155')}
              >
                {link.name}
                <span 
                  className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                    isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                  style={{ background: `linear-gradient(to right, var(--color-primary), var(--color-secondary))` }}
                ></span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-slate-700 transition-colors duration-300 rounded-lg"
            style={{ backgroundColor: isMenuOpen ? 'var(--color-light)' : undefined }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--color-primary)';
              e.currentTarget.style.backgroundColor = 'var(--color-light)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#334155';
              e.currentTarget.style.backgroundColor = isMenuOpen ? 'var(--color-light)' : 'transparent';
            }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4 animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    background: isActive(link.path) ? `linear-gradient(to right, var(--color-light), var(--color-light))` : undefined,
                    color: isActive(link.path) ? 'var(--color-primary)' : '#334155'
                  }}
                  className="font-semibold py-3 px-4 rounded-xl transition-all duration-300 animate-slide-in-left shadow-md"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-light)';
                    e.currentTarget.style.color = 'var(--color-primary)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.path)) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#334155';
                    }
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
