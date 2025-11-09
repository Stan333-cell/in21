import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#fafaf9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-14 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-10 md:mb-12">
          <div>
            <img
              src="/logo.png"
              alt="Innovative Mobile Detailing"
              className="h-12 sm:h-14 md:h-16 w-auto mb-4 sm:mb-5"
            />
            <p className="text-gray-600 leading-relaxed text-xs sm:text-sm mb-4 sm:mb-5">
              Seattle's premier mobile car detailing service, bringing showroom-quality results to your doorstep.
            </p>
            <div className="flex space-x-2.5 sm:space-x-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 bg-white border border-gray-300 rounded-lg flex items-center justify-center text-[#ff7b00] hover:border-[#ff7b00] hover:shadow-md transition-all duration-300"
              >
                <Facebook className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 bg-white border border-gray-300 rounded-lg flex items-center justify-center text-[#ff7b00] hover:border-[#ff7b00] hover:shadow-md transition-all duration-300"
              >
                <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold text-sm sm:text-base mb-3 sm:mb-4 md:mb-5">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {['About', 'Services', 'Pricing', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-xs sm:text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold text-sm sm:text-base mb-3 sm:mb-4 md:mb-5">Legal</h3>
            <ul className="space-y-2 sm:space-y-2.5">
              <li>
                <button
                  onClick={() => scrollToSection('terms')}
                  className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-xs sm:text-sm"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>

          <div id="contact">
            <h3 className="text-gray-900 font-bold text-sm sm:text-base mb-3 sm:mb-4 md:mb-5">Contact</h3>
            <ul className="space-y-2.5 sm:space-y-3">
              <li className="flex items-center">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff7b00] mr-2 sm:mr-2.5 flex-shrink-0" />
                <a href="tel:2532485104" className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-xs sm:text-sm">
                  (253) 248-5104
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff7b00] mr-2 sm:mr-2.5 flex-shrink-0" />
                <a href="mailto:hello@innovativedetailing.com" className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-xs sm:text-sm break-all">
                  hello@innovativedetailing.com
                </a>
              </li>
              <li className="flex items-center">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff7b00] mr-2 sm:mr-2.5 flex-shrink-0" />
                <span className="text-gray-600 text-xs sm:text-sm">Serving Seattle & Surrounding Areas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 sm:pt-7 md:pt-8">
          <p className="text-gray-600 text-xs text-center">
            © {currentYear} Innovative Mobile Detailing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
