import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const tealCardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        mainCardRef.current,
        { x: '-60vw', y: '10vh', rotation: -2, opacity: 0 },
        { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9 }
      )
        .fromTo(
          tealCardRef.current,
          { x: '40vw', y: '-12vh', opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.8 },
          0.15
        )
        .fromTo(
          imageRef.current,
          { x: '50vw', scale: 1.08, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, duration: 1 },
          0.25
        )
        .fromTo(
          labelRef.current,
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0.4
        )
        .fromTo(
          headlineRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.45
        )
        .fromTo(
          subheadRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.55
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.65
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([mainCardRef.current, tealCardRef.current, imageRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
            });
            gsap.set([headlineRef.current, subheadRef.current, ctaRef.current, labelRef.current], {
              opacity: 1,
              y: 0,
            });
          },
        },
      });

      // Exit animations (70% - 100%)
      scrollTl
        .fromTo(
          mainCardRef.current,
          { x: 0, y: 0, rotation: 0, opacity: 1 },
          { x: '-18vw', y: '-10vh', rotation: 1, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          tealCardRef.current,
          { x: 0, y: 0, opacity: 1 },
          { x: '18vw', y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageRef.current,
          { x: 0, scale: 1, opacity: 1 },
          { x: '18vw', scale: 1.02, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [headlineRef.current, subheadRef.current, ctaRef.current, labelRef.current],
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
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#1B2B40]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-[1]">
        <img
          src="/hero_office.jpg"
          alt="Healthcare office"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(11,20,35,0.55)]" />
      </div>

      {/* Main White Card */}
      <div
        ref={mainCardRef}
        className="absolute left-[6vw] top-[18vh] w-[62vw] lg:w-[52vw] h-auto min-h-[64vh] z-10 card-editorial p-8 lg:p-12"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-[#2EC4B6] rounded-xl flex items-center justify-center">
            <span className="text-[#0F1A2E] font-bold text-xl font-['Sora']">MBS</span>
          </div>
          <span className="text-[#0F1A2E] font-semibold text-xl font-['Sora']">
            MedBillServices
          </span>
        </div>

        {/* Content */}
        <h1
          ref={headlineRef}
          className="text-[clamp(28px,4vw,52px)] font-bold text-[#0F1A2E] leading-[1.1] mb-6 font-['Sora']"
        >
          All-in-One Medical Billing & Revenue Cycle Solutions
        </h1>

        <p
          ref={subheadRef}
          className="text-[#4A5568] text-lg lg:text-xl max-w-[90%] mb-8 leading-relaxed"
        >
          Precision billing. Faster reimbursements. Financial stability for your practice.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
          <button onClick={scrollToContact} className="btn-primary flex items-center gap-2">
            Schedule Your Free Audit
            <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={scrollToContact} className="btn-outline-dark flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Connect With Our Team
          </button>
        </div>
      </div>

      {/* Teal Accent Card */}
      <div
        ref={tealCardRef}
        className="hidden lg:block absolute left-[50vw] xl:left-[48vw] top-[18vh] w-[20vw] xl:w-[18vw] h-[22vh] z-[9] bg-[#2EC4B6] rounded-[18px]"
      />

      {/* Hero Image Card */}
      <div
        ref={imageRef}
        className="hidden lg:block absolute right-[6vw] top-[22vh] w-[34vw] xl:w-[32vw] h-[56vh] z-[12] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)]"
      >
        <img
          src="/hero_team_meeting.jpg"
          alt="Healthcare team meeting"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Micro Label */}
      <span
        ref={labelRef}
        className="hidden lg:block absolute right-[6vw] top-[10vh] z-[11] label-micro"
      >
        MEDICAL BILLING EXPERTS
      </span>

      {/* Metrics Bar - Mobile */}
      <div className="lg:hidden absolute bottom-8 left-6 right-6 z-[11] bg-[#1B2B40]/90 backdrop-blur-md rounded-xl p-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-[#2EC4B6] font-bold text-xl font-['Sora']">96%</div>
            <div className="text-[#A9B3C2] text-xs">First Pass Rate</div>
          </div>
          <div>
            <div className="text-[#2EC4B6] font-bold text-xl font-['Sora']">5-10%</div>
            <div className="text-[#A9B3C2] text-xs">Revenue Growth</div>
          </div>
          <div>
            <div className="text-[#2EC4B6] font-bold text-xl font-['Sora']">&lt;48h</div>
            <div className="text-[#A9B3C2] text-xs">Claim Turnaround</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
