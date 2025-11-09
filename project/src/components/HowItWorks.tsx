import { Calendar, MapPin, Sparkles, Phone } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      title: 'Contact Us',
      description: 'Call or book online. Tell us what your vehicle needs and we will find the perfect solution.',
    },
    {
      icon: Calendar,
      title: 'Pick Your Time & Place',
      description: 'Choose when and where, we come to your home, office, or anywhere in Seattle.',
    },
    {
      icon: MapPin,
      title: 'We Come to You',
      description: 'Relax and handle your day while our team transforms your vehicle on-site.',
    },
    {
      icon: Sparkles,
      title: 'Enjoy the Results',
      description: 'Your car shines like new! Impeccable quality and guaranteed satisfaction.',
    },
  ];

  return (
    <section id="how-it-works" className="relative py-12 sm:py-16 md:py-20 lg:py-32 bg-[#fafaf9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-block bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              How It Works
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-navy mb-4 sm:mb-6 leading-tight px-2">
            Simple. Fast. <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">Professional.</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] mx-auto mb-8 rounded-full"></div>

          <p className="text-gray-700 text-sm sm:text-base lg:text-lg xl:text-xl max-w-3xl mx-auto leading-relaxed px-2">
            Your car's transformation in 4 effortless steps, no hassle, no waiting rooms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white p-6 sm:p-8 md:p-10 rounded-2xl border-2 border-gray-300 hover:border-[#ff7b00] shadow-xl shadow-gray-400/15 hover:shadow-2xl hover:shadow-[#ff7b00]/30 transition-all duration-700 hover:transform hover:-translate-y-4 group"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-[#ff7b00]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-2xl text-white mb-4 sm:mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-[#ff7b00]/30">
                  <step.icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9" strokeWidth={2.5} />
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-navy mb-3 sm:mb-4 group-hover:text-[#ff7b00] transition-colors duration-300">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="w-8 h-1 bg-gradient-to-r from-[#ff7b00] via-[#ff7b00]/50 to-transparent rounded-full" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20 lg:mt-28 text-center">
          <div className="inline-block bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl px-6 py-6 sm:px-10 sm:py-8 md:px-14 md:py-12 shadow-2xl hover:shadow-2xl hover:shadow-[#ff7b00]/25 transition-all duration-300 hover:-translate-y-2 hover:border-[#ff7b00]/50 mx-4">
            <p className="text-navy text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed font-medium">
              <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text font-bold">Skip the drive and the wait</span>, we come to you.{' '}
              <span className="font-bold">Fast, convenient, and stress-free.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
