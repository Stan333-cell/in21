import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="videos/hero.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/80"></div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/50 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#ff7b00] animate-pulse"></div>
            <span className="text-xs sm:text-sm text-white/90 font-medium tracking-wide">Seattle & Surroundings</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
            Showroom Ready
            <span className="block bg-gradient-to-r from-[#D4AF37] to-[#ff7b00] bg-clip-text text-transparent mt-1 sm:mt-2">
              Anywhere, Anytime
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 leading-relaxed px-2">
            We bring expert care straight to your driveway, because your car deserves to look as amazing as you feel.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
            <a
              href="#contact"
              className="gloss-effect inline-flex items-center justify-center space-x-2 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold text-base sm:text-lg rounded-xl hover:shadow-2xl hover:shadow-[#ff7b00]/30 transition-all transform hover:scale-105"
            >
              <span>Get Your Free Quote</span>
              <ArrowRight size={20} className="sm:w-6 sm:h-6" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center space-x-2 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-white/10 backdrop-blur-md text-white font-semibold text-base sm:text-lg rounded-xl border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all"
            >
              <span>See Our Work</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
