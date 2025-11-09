import { Droplet, Wind, Shield, Paintbrush, Sparkles, Wrench } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Droplet,
      title: 'Exterior Wash & Wax',
      subtitle: 'Shine & Protection',
      description: 'Hand wash, clay bar treatment, and premium wax application for a mirror-like shine.',
      image: 'images/exterior.jpg',
    },
    {
      icon: Wind,
      title: 'Interior Deep Clean',
      subtitle: 'Fresh & Pristine',
      description: 'Vacuum, steam clean, leather conditioning, and odor elimination for a fresh cabin.',
      image: 'images/interior.jpg',
    },
    {
      icon: Shield,
      title: 'Paint Protection',
      subtitle: 'Long-Lasting Shine',
      description: 'Advanced paint protection that shields your vehicle from environmental damage and UV rays.',
      image: 'images/paint.jpg',
    },
    {
      icon: Paintbrush,
      title: 'Leather Steaming',
      subtitle: 'Disinfect & Freshen',
      description: 'Professional steam cleaning to disinfect leather surfaces and eliminate odors.',
      image: 'images/steam.jpg',
    },
    {
      icon: Sparkles,
      title: 'Headlight Restoration',
      subtitle: 'Crystal Clear',
      description: 'Crystal-clear headlights that improve visibility and appearance.',
      image: 'images/headlight.jpg',
    },
    {
      icon: Wrench,
      title: 'Engine Bay Detailing',
      subtitle: 'Pristine Engine',
      description: 'Thorough cleaning and dressing of your engine compartment.',
      image: 'images/engine.jpg',
    },
  ];

  return (
    <section id="services" className="relative py-16 sm:py-20 lg:py-24 bg-[#fafaf9] overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="bg-[#2b2b2b] rounded-[2rem] sm:rounded-[3rem] lg:rounded-[4rem] shadow-2xl py-16 sm:py-20 lg:py-24 px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              Our Services
            </p>
          </div>

          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 px-4 text-white leading-tight">
            Premium Detailing <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">Excellence</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] mx-auto mb-8 rounded-full"></div>

          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-4 leading-relaxed">
            Comprehensive solutions that restore, protect, and maintain your vehicle's beauty
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-2xl overflow-hidden group cursor-pointer shadow-lg border border-gray-700/50 hover:shadow-2xl hover:shadow-orange-500/30 hover:border-[#ff7b00]/50 transition-all duration-700 hover:scale-105 hover:-translate-y-3"
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/60 to-slate-900/20 group-hover:from-slate-900/75 group-hover:via-slate-900/40 group-hover:to-slate-900/10 transition-all duration-500"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent"></div>
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-orange-500/20 backdrop-blur-sm rounded-full">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
                    </div>
                  </div>

                  <div className="mb-2">
                    <h3 className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-medium text-orange-400 text-sm sm:text-base lg:text-lg">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-orange-400 font-medium text-xs sm:text-sm">
                      Learn More
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border border-orange-500/20 group-hover:border-orange-500/80 rounded-2xl transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-16">
          <a
            href="#packages"
            className="gloss-effect inline-flex items-center px-10 py-5 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#ff7b00]/30 hover:-translate-y-1 transition-all duration-300"
          >
            View all services
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
