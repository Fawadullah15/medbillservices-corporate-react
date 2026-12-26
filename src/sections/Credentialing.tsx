import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Credentialing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const whiteCardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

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
          whiteCardRef.current,
          { x: '-70vw', rotation: -2, opacity: 0 },
          { x: 0, rotation: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          imageRef.current,
          { x: '70vw', scale: 1.08, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0.06
        )
        .fromTo(
          labelRef.current,
          { y: '-10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          headlineRef.current,
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.12
        )
        .fromTo(
          bodyRef.current,
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.14
        )
        .fromTo(
          ctaRef.current,
          { y: '8vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.16
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          whiteCardRef.current,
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
          [labelRef.current, headlineRef.current, bodyRef.current, ctaRef.current],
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#1B2B40]"
    >
      {/* White Editorial Card */}
      <div
        ref={whiteCardRef}
        className="absolute left-[6vw] top-[16vh] w-[52vw] h-[68vh] card-editorial p-10 lg:p-14 z-10 flex flex-col justify-center"
      >
        {/* Label */}
        <span ref={labelRef} className="label-micro mb-4">
          CREDENTIALING
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#0F1A2E] leading-[1.1] mb-6 font-['Sora']"
        >
          Credentialing & Enrollment
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-[#4A5568] text-lg leading-relaxed mb-8 max-w-[90%]"
        >
          We handle payer enrollment, re-credentialing, and compliance
          documentation—so your providers stay active and your cash flow stays
          uninterrupted.
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToContact}
          className="btn-outline-dark w-fit flex items-center gap-2"
        >
          Learn About Credentialing
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Image Card */}
      <div
        ref={imageRef}
        className="absolute right-[6vw] top-[18vh] w-[36vw] h-[64vh] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)] z-[12]"
      >
        <img
          src="/credentialing_laptop.jpg"
          alt="Credentialing work"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Credentialing;
