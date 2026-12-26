import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ServicesOverview = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const labelCardRef = useRef<HTMLDivElement>(null);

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
          headlineRef.current,
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          paragraphRef.current,
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.06
        )
        .fromTo(
          ctaRef.current,
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          imageRef.current,
          { x: '60vw', scale: 1.06, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0.08
        )
        .fromTo(
          labelCardRef.current,
          { y: '-30vh', rotation: 2, opacity: 0 },
          { y: 0, rotation: 0, opacity: 1, ease: 'none' },
          0.12
        );

      // SETTLE (30% - 70%) - hold positions

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          headlineRef.current,
          { x: 0, y: 0, opacity: 1 },
          { x: '-10vw', y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [paragraphRef.current, ctaRef.current],
          { x: 0, opacity: 1 },
          { x: '-8vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageRef.current,
          { x: 0, scale: 1, opacity: 1 },
          { x: '12vw', scale: 1.02, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          labelCardRef.current,
          { y: 0, opacity: 1 },
          { y: '-10vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#1B2B40]"
    >
      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[52vw] text-[clamp(36px,4.5vw,64px)] font-bold text-[#2EC4B6] leading-[1.05] font-['Sora'] z-10"
      >
        Comprehensive RCM Services
      </h2>

      {/* Supporting Paragraph */}
      <p
        ref={paragraphRef}
        className="absolute left-[6vw] top-[46vh] w-[34vw] text-[#A9B3C2] text-lg leading-relaxed z-10"
      >
        From claim submission to payment posting, we manage the full revenue cycle
        so your team can focus on patient care.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToServices}
        className="absolute left-[6vw] top-[62vh] z-10 btn-primary flex items-center gap-2"
      >
        Explore Our Services
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Image Card */}
      <div
        ref={imageRef}
        className="absolute right-[6vw] top-[18vh] w-[38vw] h-[64vh] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)] z-[12]"
      >
        <img
          src="/services_reception.jpg"
          alt="Hospital reception"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Label Card */}
      <div
        ref={labelCardRef}
        className="absolute right-[34vw] top-[12vh] w-[22vw] h-[18vh] bg-[#F6F7F9] rounded-[18px] flex items-center justify-center shadow-[0_18px_45px_rgba(0,0,0,0.28)] z-[13]"
      >
        <span className="label-micro text-[#0F1A2E]">SERVICES</span>
      </div>
    </section>
  );
};

export default ServicesOverview;
