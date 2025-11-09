import { Phone } from 'lucide-react';

export default function SmallCTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-yellow-400 to-orange-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
          Ready to Transform Your Vehicle?
        </h2>
        <p className="text-lg text-navy/80 mb-8 max-w-2xl mx-auto">
          Book your appointment today and experience the difference of premium mobile detailing
        </p>
        <a
          href="#contact"
          className="inline-flex items-center space-x-3 px-10 py-4 bg-navy text-white font-bold text-lg rounded-lg hover:bg-navy/90 transition-all transform hover:scale-105 shadow-xl"
        >
          <Phone size={24} />
          <span>SCHEDULE NOW</span>
        </a>
      </div>
    </section>
  );
}
