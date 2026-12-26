import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "MBS reduced our denial rate and improved cash flow within the first quarter. Their team feels like an extension of ours.",
    author: 'Dr. Sara Shehzad R. Chen',
    title: 'Chief of Surgery',
    rating: 5,
  },
  {
    quote:
      "The credentialing process used to take us months. With MBS, we were fully enrolled in just weeks. Incredible service.",
    author: 'David Lee',
    title: 'Nurse Practitioner',
    rating: 5,
  },
  {
    quote:
      "Their compliance expertise gave us peace of mind during our audit. We passed with flying colors thanks to MBS.",
    author: 'Dr. Sarah J. Miller',
    title: 'Pediatrician',
    rating: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const testimonialCardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const attributionRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          testimonialCardRef.current,
          { x: '-70vw', rotation: -2, opacity: 0 },
          { x: 0, rotation: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          imageRef.current,
          { x: '70vw', scale: 1.06, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0.06
        )
        .fromTo(
          [labelRef.current, headlineRef.current],
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none', stagger: 0.02 },
          0.1
        )
        .fromTo(
          quoteRef.current,
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.12
        )
        .fromTo(
          [attributionRef.current, ctaRef.current],
          { y: '8vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none', stagger: 0.02 },
          0.16
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          testimonialCardRef.current,
          { x: 0, opacity: 1 },
          { x: '-14vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageRef.current,
          { x: 0, opacity: 1 },
          { x: '14vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [labelRef.current, headlineRef.current, quoteRef.current, attributionRef.current, ctaRef.current],
          { y: 0, opacity: 1 },
          { y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const current = testimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#1B2B40]"
    >
      {/* White Testimonial Card (Left) */}
      <div
        ref={testimonialCardRef}
        className="absolute left-[6vw] top-[16vh] w-[48vw] h-[68vh] card-editorial p-10 lg:p-14 z-10 flex flex-col justify-center"
      >
        {/* Label */}
        <span ref={labelRef} className="label-micro mb-4">
          TESTIMONIALS
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#0F1A2E] leading-[1.1] mb-8 font-['Sora']"
        >
          What Our Clients Say
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < current.rating ? 'text-[#2EC4B6] fill-[#2EC4B6]' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="ml-2 text-[#0F1A2E] font-semibold">5.0</span>
        </div>

        {/* Quote */}
        <div className="relative mb-6">
          <Quote className="absolute -left-2 -top-2 w-8 h-8 text-[#2EC4B6]/20" />
          <p
            ref={quoteRef}
            className="text-[#4A5568] text-lg leading-relaxed pl-6 italic"
          >
            "{current.quote}"
          </p>
        </div>

        {/* Attribution */}
        <div ref={attributionRef} className="mb-8">
          <p className="text-[#0F1A2E] font-semibold">{current.author}</p>
          <p className="text-[#4A5568] text-sm">{current.title}</p>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={prevTestimonial}
            className="w-10 h-10 rounded-full border border-[#0F1A2E]/20 flex items-center justify-center hover:bg-[#0F1A2E] hover:text-[#F6F7F9] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextTestimonial}
            className="w-10 h-10 rounded-full border border-[#0F1A2E]/20 flex items-center justify-center hover:bg-[#0F1A2E] hover:text-[#F6F7F9] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="text-[#4A5568] text-sm ml-2">
            {currentIndex + 1} / {testimonials.length}
          </span>
        </div>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToContact}
          className="btn-outline-dark w-fit flex items-center gap-2"
        >
          Read More Success Stories
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Image Card (Right) */}
      <div
        ref={imageRef}
        className="absolute right-[6vw] top-[18vh] w-[40vw] h-[64vh] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)] z-[12]"
      >
        <img
          src="/testimonials_consultation.jpg"
          alt="Client consultation"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Testimonials;
