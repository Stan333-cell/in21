import { Check, Star } from 'lucide-react';

export default function Packages() {
  const packages = [
    {
      name: 'Express Detail',
      price: '$X',
      popular: false,
      cta: 'Book Quick Wash',
      features: [
        'Exterior hand wash with premium soap',
        'Professional wheel & tire cleaning',
        'Interior vacuum and surface wipe-down',
        'Streak-free window cleaning inside & out',
        'Fresh scent application',
      ],
    },
    {
      name: 'Premium Detail',
      price: '$X',
      popular: true,
      cta: 'Get Full Interior + Exterior',
      features: [
        'Everything in Express Detail',
        'Clay bar treatment removes contaminants',
        'Premium wax keeps your car shining for weeks',
        'Deep interior clean restores like-new feel',
        'Leather conditioning prevents cracking',
        'Engine bay cleaning for resale value',
      ],
    },
    {
      name: 'Ultimate Detail',
      price: '$X',
      popular: false,
      cta: 'Transform My Car',
      features: [
        'Everything in Premium Detail',
        'Paint correction removes swirls and scratches',
        'Ceramic coating protects paint for 6+ months',
        'Headlight restoration improves visibility',
        'Pet hair removal with specialized tools',
        'Odor elimination leaves cabin fresh',
        '6-month shine warranty included',
      ],
    },
  ];

  const handleContactClick = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="packages" className="relative py-10 sm:py-12 md:py-16 lg:py-20 bg-[#fafaf9] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <div className="inline-block bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-4 py-1.5 sm:px-6 sm:py-2 mb-4 sm:mb-6">
            <p className="text-xs uppercase tracking-widest text-white font-bold">
              Our Packages
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-3 sm:mb-4 md:mb-6 leading-tight px-4">
            Solutions For <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">Every Vehicle</span>
          </h2>

          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] mx-auto mb-4 sm:mb-6 md:mb-8 rounded-full"></div>

          <p className="text-sm sm:text-base lg:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
            Transparent pricing. No hidden fees. Choose the package that matches your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-6xl mx-auto mb-8 sm:mb-10 md:mb-12">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 transition-all duration-500 ${
                pkg.popular
                  ? 'bg-gradient-to-br from-[#ff7b00]/10 to-[#e67500]/5 border-2 border-[#ff7b00]/60 shadow-lg shadow-[#ff7b00]/15 sm:scale-105 hover:shadow-xl hover:shadow-[#ff7b00]/30 hover:border-[#ff7b00]'
                  : 'bg-gray-50 border-2 border-gray-300 shadow-xl shadow-gray-400/20 hover:shadow-2xl hover:shadow-[#ff7b00]/25 hover:border-[#ff7b00]/50'
              } hover:-translate-y-2`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 px-3 py-1.5 sm:px-5 sm:py-2 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold rounded-full text-xs uppercase tracking-wider shadow-lg flex items-center space-x-1.5">
                  <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" />
                  <span>Popular</span>
                </div>
              )}

              <div className="text-center mb-5 sm:mb-6 md:mb-8">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-navy mb-2 sm:mb-3">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">
                    {pkg.price}
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6 md:mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full flex items-center justify-center mr-2 sm:mr-2.5 mt-0.5">
                      <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-gray-700 text-xs sm:text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleContactClick}
                className={`gloss-effect w-full py-3 sm:py-3.5 md:py-4 rounded-lg sm:rounded-xl font-bold text-sm transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white hover:shadow-2xl hover:shadow-[#ff7b00]/40 hover:scale-105'
                    : 'bg-navy text-white hover:bg-[#1a2942] hover:scale-105 hover:shadow-xl'
                }`}
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#c49b00] via-[#d66900] to-[#e67000] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row items-center justify-center mb-3 sm:mb-4 space-y-2 sm:space-y-0">
              <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white sm:mr-3" strokeWidth={3} />
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-white text-center">Satisfaction Guaranteed or We'll Re-Detail for Free</h3>
            </div>
            <p className="text-white/90 text-xs sm:text-sm md:text-base mb-4 sm:mb-5 leading-relaxed text-center">
              Every vehicle is unique. We offer fully customized care plans tailored to your specific needs and budget.
            </p>
            <button
              onClick={handleContactClick}
              className="inline-block bg-gray-50 text-[#ff7b00] px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Get a Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
