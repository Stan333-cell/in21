import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div
          className={`flex items-center justify-between px-6 sm:px-8 h-16 sm:h-20 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg'
              : 'bg-white/10 backdrop-blur-md hover:bg-white/15'
          }`}
        >
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="Innovative Mobile Detailing"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto"
            />
          </div>

          <div className="hidden md:flex items-center justify-center flex-1 space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm lg:text-base font-medium transition-colors ${
                  isScrolled
                    ? 'text-gray-800 hover:text-[#ff7b00]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 px-6 py-2 sm:py-3 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold text-sm lg:text-base rounded-full hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 transition-all duration-300 whitespace-nowrap"
            >
              <span>Book Now</span>
              <span>→</span>
            </a>
          </div>

          <button
            className="md:hidden p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X size={24} className={isScrolled ? 'text-gray-800' : 'text-white'} />
            ) : (
              <Menu size={24} className={isScrolled ? 'text-gray-800' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className={`md:hidden mt-2 mx-4 sm:mx-6 rounded-3xl transition-all duration-300 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg'
              : 'bg-white/10 backdrop-blur-md'
          }`}
        >
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`block font-medium transition-colors ${
                  isScrolled
                    ? 'text-gray-800 hover:text-[#ff7b00]'
                    : 'text-white/80 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block text-center px-6 py-3 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold rounded-full hover:shadow-xl hover:shadow-orange-500/30 transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
