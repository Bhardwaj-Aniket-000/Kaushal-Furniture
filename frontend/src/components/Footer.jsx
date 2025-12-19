import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Admin', path: '/admin/login' },
  ];

  const productCategories = [
    { name: 'School Furniture', path: '/products?category=School Furniture' },
    { name: 'Whiteboards', path: '/products?category=Whiteboards' },
    { name: 'Dusters & Accessories', path: '/products?category=Dusters & Accessories' },
    { name: 'Laboratory Furniture', path: '/products?category=Laboratory Furniture' },
    { name: 'Library Furniture', path: '/products?category=Library Furniture' },
  ];

  return (
    <footer 
      className="text-slate-300 relative overflow-hidden"
      style={{ 
        background: `linear-gradient(to bottom right, var(--color-footer-bg), #0f172a, var(--color-footer-bg))` 
      }}
    >
      <div 
        className="absolute inset-0"
        style={{ background: `linear-gradient(to bottom right, var(--color-primary), transparent)`, opacity: 0.1 }}
      ></div>
      
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About */}
          <div className="animate-fade-in text-center md:text-left">
            <div className="mb-4 md:mb-6">
              <h3 className="text-white font-bold text-xl md:text-2xl mb-2">Kaushal School Furniture</h3>
              <p className="text-xs md:text-sm text-blue-400 font-medium">Quality School Furniture</p>
            </div>
            <p className="text-sm md:text-base mb-6 text-slate-400 leading-relaxed">
              Leading manufacturer of school furniture, whiteboards, and educational equipment in Jind, Haryana.
            </p>
            <div className="flex gap-3 justify-center md:justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1e293b'}
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-linear-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1e293b'}
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-red-500/50"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="animate-fade-in text-center md:text-left" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span 
                className="absolute -bottom-2 left-0 w-12 h-1 rounded-full"
                style={{ background: `linear-gradient(to right, var(--color-primary), var(--color-secondary))` }}
              ></span>
            </h3>
            <ul className="space-y-3 mt-6">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 transition-all duration-300 hover:translate-x-2 inline-block"
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="animate-fade-in text-center md:text-left" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Products
              <span 
                className="absolute -bottom-2 left-0 w-12 h-1 rounded-full"
                style={{ background: `linear-gradient(to right, var(--color-primary), var(--color-secondary))` }}
              ></span>
            </h3>
            <ul className="space-y-3 mt-6">
              {productCategories.map((category) => (
                <li key={category.path}>
                  <Link
                    to={category.path}
                    className="text-sm text-slate-400 transition-all duration-300 hover:translate-x-2 inline-block"
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                  >
                    → {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 flex flex-col items-center md:items-start">
              <li className="flex items-start gap-2 text-sm">
                <MapPin size={18} className="shrink-0 mt-1 text-blue-400" />
                <span className="text-left">Near Ashoka Book Depot, Patiala Chowk, Jind, Haryana - 126102</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone size={18} className="shrink-0 text-blue-400" />
                <div className="text-left">
                  <a href="tel:+918307477229" className="hover:text-blue-400">+91-8307477229</a>
                  <br />
                  <a href="tel:+918307074231" className="hover:text-blue-400">+91-8307074231</a>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail size={18} className="shrink-0 mt-1 text-blue-400" />
                <div className="text-left">
                  <a href="mailto:info@kaushalschoolfurniture.com" className="hover:text-blue-400 break-all">
                    info@kaushalschoolfurniture.com
                  </a>
                  <br />
                  <a href="mailto:sales@kaushalschoolfurniture.com" className="hover:text-blue-400 break-all">
                    sales@kaushalschoolfurniture.com
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <MessageCircle size={18} className="shrink-0 text-blue-400" />
                <span className="text-left">Mon-Sat: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 py-4 md:py-6">
          {/* Desktop: Center Aligned */}
          <div className="hidden md:block text-center">
            <p className="text-gray-600 text-xs mb-1">
              © 2025 <span 
                className="font-semibold" 
                style={{ color: 'var(--color-primary)' }}
              >Kaushal School Furniture</span>. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              Designed by <span 
                className="font-semibold" 
                style={{ color: 'var(--color-primary)' }}
              >Larawans Digital Agency</span>
            </p>
          </div>

          {/* Mobile: Vertical Stack */}
          <div className="md:hidden text-center space-y-1.5">
            <p className="text-gray-600 text-xs">
              © 2025 <span 
                className="font-semibold" 
                style={{ color: 'var(--color-primary)' }}
              >Kaushal School Furniture</span>
            </p>
            <p className="text-gray-600 text-xs">
              All rights reserved.
            </p>
            <p className="text-gray-500 text-xs pt-1.5 border-t border-gray-200 mt-1.5">
              Designed by <span 
                className="font-semibold" 
                style={{ color: 'var(--color-primary)' }}
              >Larawans Digital Agency</span>
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918307477229"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-linear-to-br from-green-500 to-green-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 z-50 animate-pulse-slow group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={30} className="group-hover:scale-110 transition-transform" />
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full animate-ping"></span>
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">1</span>
      </a>
    </footer>
  );
};

export default Footer;
