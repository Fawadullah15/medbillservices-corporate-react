import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Cloud, Zap, Database } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Technology = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const dataCardRef = useRef<HTMLDivElement>(null);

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
          [bodyRef.current, ctaRef.current],
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none', stagger: 0.02 },
          0.08
        )
        .fromTo(
          imageRef.current,
          { x: '70vw', scale: 1.06, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0.06
        )
        .fromTo(
          dataCardRef.current,
          { y: '40vh', rotation: -2, opacity: 0 },
          { y: 0, rotation: 0, opacity: 1, ease: 'none' },
          0.12
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          headlineRef.current,
          { x: 0, opacity: 1 },
          { x: '-10vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [bodyRef.current, ctaRef.current],
          { x: 0, opacity: 1 },
          { x: '-8vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageRef.current,
          { x: 0, opacity: 1 },
          { x: '12vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          dataCardRef.current,
          { y: 0, opacity: 1 },
          { y: '12vh', opacity: 0, ease: 'power2.in' },
          0.7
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#1B2B40]"
    >
      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[46vw] text-[clamp(36px,4.5vw,64px)] font-bold text-[#F6F7F9] leading-[1.05] font-['Sora'] z-10"
      >
        Advanced Healthcare Technology
      </h2>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[40vh] w-[34vw] text-[#A9B3C2] text-lg leading-relaxed z-10"
      >
        Secure, cloud-based workflows with real-time dashboards, automated claim
        tracking, and seamless EHR integration.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute left-[6vw] top-[56vh] z-10 btn-primary flex items-center gap-2"
      >
        See How We Work
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Image Card */}
      <div
        ref={imageRef}
        className="absolute right-[6vw] top-[18vh] w-[40vw] h-[64vh] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)] z-[12]"
      >
        <img
          src="/technology_dashboard.jpg"
          alt="Technology dashboard"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Teal Data Card */}
      <div
        ref={dataCardRef}
        className="absolute right-[30vw] top-[62vh] w-[26vw] h-[22vh] bg-[#2EC4B6] rounded-[18px] p-6 flex flex-col justify-center z-[13] shadow-[0_18px_45px_rgba(0,0,0,0.28)]"
      >
        <div className="flex items-center gap-2 mb-3">
          <Cloud className="w-5 h-5 text-[#0F1A2E]" />
          <Zap className="w-5 h-5 text-[#0F1A2E]" />
          <Database className="w-5 h-5 text-[#0F1A2E]" />
        </div>
        <p className="text-[#0F1A2E] font-bold text-lg font-['Sora']">
          99.9% Uptime
        </p>
        <p className="text-[#0F1A2E]/80 text-sm">
          End-to-End Encryption
        </p>
      </div>
    </section>
  );
};

export default Technology;
