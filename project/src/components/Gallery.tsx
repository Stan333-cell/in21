import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const gallery = [
    {
      before: 'images/before.jpg',
      after: 'images/after.jpg',
      title: 'Premium Interior Clean',
      description: 'Deep cleaning, upholstery care, and leather conditioning',
    },
    {
      before: '',
      after: '',
      title: 'Wheel & Tire Care',
      description: 'Professional degreasing and protection application',
    },
    {
      before: '',
      after: '',
      title: 'Exterior Complete Detail',
      description: 'Full wash, polish, and paint protection',
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
    setSliderPosition(50);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    setSliderPosition(50);
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setSliderPosition(50);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const currentImage = gallery[activeIndex];

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-block bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              Our Projects
            </p>
          </div>

          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 md:mb-8 px-4 text-navy leading-tight">
            See the <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">Difference</span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-muted max-w-3xl mx-auto mt-3 sm:mt-4 md:mt-6 px-4 leading-relaxed">
            Drag the slider to see the dramatic transformation our detailing services deliver
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-6 sm:mb-8">
          <div className="relative bg-gray-50 rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-300">
            <div
              ref={containerRef}
              className="relative h-56 sm:h-64 md:h-80 lg:h-96 xl:h-[500px] cursor-ew-resize select-none touch-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="absolute inset-0">
                <img
                  src={currentImage.before}
                  alt="Before detailing"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 md:top-4 md:left-4 bg-gray-900/80 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 shadow-lg">
                  <span className="font-bold text-white text-xs sm:text-sm">BEFORE</span>
                </div>
              </div>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentImage.after}
                  alt="After detailing"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 shadow-lg">
                  <span className="font-bold text-navy text-xs sm:text-sm">AFTER</span>
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-10"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform duration-200">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full flex items-center justify-center">
                    <div className="flex space-x-0.5">
                      <div className="w-0.5 h-2 sm:h-3 bg-white rounded-full"></div>
                      <div className="w-0.5 h-2 sm:h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2 sm:bottom-3 md:bottom-4 left-1/2 transform -translate-x-1/2 bg-navy/80 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-1.5 md:px-6 md:py-2 shadow-lg">
                <span className="text-white text-xs sm:text-sm font-medium">← Drag to compare →</span>
              </div>

              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-3 md:left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-navy rounded-full p-2 sm:p-2.5 md:p-3 transition-all duration-200 z-20 shadow-lg hover:shadow-xl hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-3 md:right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-navy rounded-full p-2 sm:p-2.5 md:p-3 transition-all duration-200 z-20 shadow-lg hover:shadow-xl hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </button>
            </div>

            <div className="p-4 sm:p-5 md:p-6 text-center border-t border-gray-200">
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-navy mb-1 sm:mb-2">
                {currentImage.title}
              </h3>
              <p className="text-muted text-sm sm:text-base">
                {currentImage.description}
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-4 sm:mt-5 md:mt-6 space-x-2 sm:space-x-3">
            {gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-200 rounded-full ${
                  index === activeIndex
                    ? 'w-8 h-3 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00]'
                    : 'w-3 h-3 bg-gray-400 hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="text-center mt-6 sm:mt-8 md:mt-10">
            <a
              href="#packages"
              className="inline-flex items-center space-x-2 px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold text-base sm:text-lg rounded-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <span>View Gallery</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
