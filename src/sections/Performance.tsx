import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp, Clock, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Performance = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const metricCardRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  const [counters, setCounters] = useState({ firstPass: 0, revenue: 0, turnaround: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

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
          onEnter: () => {
            if (!hasAnimated) {
              setHasAnimated(true);
              // Animate counters
              gsap.to({}, {
                duration: 1.5,
                onUpdate: function() {
                  const progress = this.progress();
                  setCounters({
                    firstPass: Math.round(96 * progress),
                    revenue: Math.round(10 * progress),
                    turnaround: Math.round(48 * progress),
                  });
                },
              });
            }
          },
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          imageRef.current,
          { x: '-70vw', scale: 1.06, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          metricCardRef.current,
          { x: '70vw', rotation: 2, opacity: 0 },
          { x: 0, rotation: 0, opacity: 1, ease: 'none' },
          0.06
        )
        .fromTo(
          [labelRef.current, headlineRef.current],
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none', stagger: 0.02 },
          0.1
        )
        .fromTo(
          metricsRef.current,
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.14
        )
        .fromTo(
          ctaRef.current,
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.18
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          imageRef.current,
          { x: 0, opacity: 1 },
          { x: '-12vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          metricCardRef.current,
          { x: 0, opacity: 1 },
          { x: '12vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          metricsRef.current,
          { y: 0, opacity: 1 },
          { y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.75
        )
        .fromTo(
          [labelRef.current, headlineRef.current, ctaRef.current],
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, [hasAnimated]);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const metrics = [
    { icon: CheckCircle, value: `${counters.firstPass}%`, label: 'First Pass Approval' },
    { icon: TrendingUp, value: `5-${counters.revenue}%`, label: 'Revenue Growth' },
    { icon: Clock, value: `<${counters.turnaround}h`, label: 'Claim Turnaround' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#1B2B40]"
    >
      {/* Image Card (Left) */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] h-[64vh] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)] z-[12]"
      >
        <img
          src="/performance_chart.jpg"
          alt="Performance analytics"
          className="w-full h-full object-cover"
        />
      </div>

      {/* White Metric Card (Right) */}
      <div
        ref={metricCardRef}
        className="absolute right-[6vw] top-[16vh] w-[46vw] h-[68vh] card-editorial p-10 lg:p-14 z-10 flex flex-col justify-center"
      >
        {/* Label */}
        <span ref={labelRef} className="label-micro mb-4">
          PERFORMANCE
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#0F1A2E] leading-[1.1] mb-8 font-['Sora']"
        >
          Proven Performance Metrics
        </h2>

        {/* Metrics */}
        <div ref={metricsRef} className="grid grid-cols-3 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-[#F6F7F9] border border-[rgba(15,26,46,0.1)] rounded-xl p-4 text-center"
            >
              <metric.icon className="w-6 h-6 text-[#2EC4B6] mx-auto mb-2" />
              <div className="text-[clamp(24px,2.5vw,36px)] font-bold text-[#0F1A2E] font-['Sora']">
                {metric.value}
              </div>
              <div className="text-[#4A5568] text-xs mt-1">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToContact}
          className="btn-primary w-fit flex items-center gap-2"
        >
          Request a Free Audit
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default Performance;
