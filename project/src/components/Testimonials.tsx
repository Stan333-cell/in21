import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Capitol Hill',
      vehicle: '2021 Tesla Model 3',
      service: 'Premium Detail',
      rating: 5,
      text: 'Absolutely incredible service! They came to my office and my car looked brand new when they were done. Worth every penny.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'James Rodriguez',
      location: 'Ballard',
      vehicle: '2019 BMW X5',
      service: 'Ultimate Detail',
      rating: 5,
      text: 'I have tried three other detailing services in Seattle, but Innovative is hands down the best. Professional, thorough, and convenient.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Emily Chen',
      location: 'Queen Anne',
      vehicle: '2020 Honda CR-V',
      service: 'Interior Deep Clean',
      rating: 5,
      text: 'My car interior was a disaster with two kids. They transformed it completely. I cannot believe how clean it is now!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-10 sm:py-12 md:py-16 lg:py-20 bg-[#fafaf9] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-10 md:mb-12 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-4 py-1.5 sm:px-6 sm:py-2 mb-4 sm:mb-6">
            <p className="text-xs uppercase tracking-widest text-white font-bold">
              Testimonials
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-3 sm:mb-4 md:mb-6 leading-tight px-4">
            Trusted by 500+ <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">Seattle Drivers</span>
          </h2>

          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] mx-auto mb-4 sm:mb-6 md:mb-8 rounded-full"></div>

          <p className="text-sm sm:text-base lg:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
            Real stories from real people who chose excellence for their vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 shadow-xl shadow-gray-400/15 hover:shadow-2xl border-2 border-gray-300 hover:border-[#ff7b00] transition-all duration-500 transform hover:-translate-y-2 group ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex mb-4 sm:mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#ff7b00] fill-[#ff7b00]" />
                ))}
              </div>

              <p className="text-gray-800 text-xs sm:text-sm md:text-base leading-relaxed mb-5 sm:mb-6 italic font-medium">
                "{testimonial.text}"
              </p>

              <div className="border-t-2 border-gray-200 pt-4 sm:pt-5">
                <div className="flex items-center mb-2.5 sm:mb-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover mr-3 border-2 border-gray-200 group-hover:border-[#ff7b00] transition-all duration-300"
                  />
                  <div>
                    <div className="font-bold text-navy text-sm sm:text-base group-hover:text-[#ff7b00] transition-colors duration-300">{testimonial.name}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 inline-block">
                  <p className="text-xs text-gray-600">
                    <span className="font-semibold text-gray-700">{testimonial.vehicle}</span> • {testimonial.service}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: '450ms' }}>
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl sm:rounded-2xl px-5 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 shadow-xl shadow-gray-400/15 border-2 border-gray-300 hover:border-[#ff7b00] hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3"
              />
              <span className="font-bold text-navy text-sm sm:text-base">Google Reviews</span>
            </div>
            <div className="hidden sm:block text-gray-300 font-bold">•</div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#ff7b00] fill-[#ff7b00]" />
                ))}
              </div>
              <span className="font-bold text-navy text-base sm:text-lg">5.0</span>
              <span className="text-gray-600 text-xs sm:text-sm font-medium">(500+ reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
