import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: 'Do I need to be around while you detail my car?',
      answer: "Nope! Most of our clients just leave their keys with us and go about their day. We'll text you as soon as we're finished. Easy as that.",
    },
    {
      question: 'How long will it take?',
      answer: 'It depends on what you choose! Express Details take about 1-2 hours, Premium runs 3-4 hours, and our Ultimate package is 5-6 hours. We’ll give you an exact time estimate when you book.',
    },
    {
      question: 'Where do you service?',
      answer: 'We cover all of Seattle and the surrounding areas—Bellevue, Redmond, Kirkland, Renton, you name it. Outside those zones? Just reach out and we’ll see what we can do!',
    },
    {
      question: 'What happens if it rains?',
      answer: 'We bring our own water tanks, so we’re pretty self-sufficient! We might need to plug into a standard outlet for some services, but if that’s not available, we can work around it. Rain or shine, we’ll make it happen.',
    },
    {
      question: 'What if I’m not happy with the results?',
      answer: 'We stand by our work 100%. If something’s not right, just let us know and we’ll come back to fix it—or give you a full refund. Your satisfaction is our guarantee.',
    },
    {
      question: 'Can you handle pet hair and stubborn smells?',
      answer: 'Absolutely! Pet hair removal and odor elimination are included in our Premium and Ultimate packages. We use professional-grade tools that tackle even the toughest messes—your car will smell and look fresh again.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-10 sm:py-12 md:py-16 lg:py-20 bg-[#fafaf9] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#2b2b2b] rounded-xl sm:rounded-2xl md:rounded-3xl lg:rounded-[3rem] shadow-2xl py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div className="inline-block bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] rounded-full px-4 py-1.5 sm:px-6 sm:py-2 mb-4 sm:mb-6">
            <p className="text-xs uppercase tracking-widest text-white font-bold">
              FAQ
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 md:mb-6 leading-tight px-4">
            Questions? <span className="text-transparent bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] bg-clip-text">Answers.</span>
          </h2>

          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] mx-auto mb-4 sm:mb-6 md:mb-8 rounded-full"></div>

          <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed px-4">
            Everything you need to know about our mobile detailing service
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#ff7b00]/50 transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-1 backdrop-blur-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 sm:p-5 md:p-6 text-left hover:bg-white/[0.03] transition-colors duration-200"
              >
                <h3 className="text-sm sm:text-base md:text-lg font-bold text-white pr-3 sm:pr-4 transition-colors duration-200">
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  openIndex === index ? 'bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00]' : 'bg-white/10'
                }`}>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ${
                      openIndex === index ? 'text-white transform rotate-180' : 'text-[#ff7b00]'
                    }`}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 border-t border-white/10">
                  <p className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed pt-3 sm:pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 md:mt-14 text-center">
          <p className="text-gray-300 mb-5 sm:mb-6 md:mb-8 text-base sm:text-lg md:text-xl font-medium px-4">Still have questions?</p>
          <button
            onClick={() => scrollToSection('contact')}
            className="gloss-effect inline-flex items-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-[#d4a200] via-[#e67500] to-[#ff7b00] text-white font-bold text-sm sm:text-base md:text-lg rounded-lg sm:rounded-xl hover:shadow-2xl hover:shadow-[#ff7b00]/30 hover:-translate-y-1 transition-all duration-300"
          >
            <span>Get in Touch</span>
            <span className="ml-2">→</span>
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}
