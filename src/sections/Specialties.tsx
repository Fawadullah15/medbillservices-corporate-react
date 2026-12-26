import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Heart, Bone, Brain, Baby, Activity, Stethoscope, Syringe, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const specialties = [
  { icon: Stethoscope, title: 'Primary Care / Family Medicine', description: 'Comprehensive billing for general practice and family health services.' },
  { icon: Heart, title: 'Cardiology', description: 'Specialized coding for cardiac procedures, diagnostics, and interventions.' },
  { icon: Bone, title: 'Orthopedics', description: 'Expert handling of surgical and non-surgical musculoskeletal billing.' },
  { icon: Activity, title: 'Dermatology', description: 'Precise coding for skin procedures, biopsies, and cosmetic treatments.' },
  { icon: Brain, title: 'Mental Health / Behavioral Health', description: 'Sensitive handling of psychiatric and counseling service billing.' },
  { icon: Syringe, title: 'Urgent Care', description: 'Fast-track billing for walk-in clinics and emergency services.' },
  { icon: Users, title: 'Surgery / ASC', description: 'Complex surgical coding for hospitals and ambulatory centers.' },
  { icon: Baby, title: 'Pediatrics', description: 'Specialized billing for infant, child, and adolescent healthcare.' },
];

const Specialties = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation with stagger
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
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
      id="specialties"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#F6F7F9]"
    >
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <span className="label-micro mb-4 block">SPECIALTIES</span>
          <h2 className="text-[clamp(36px,4vw,56px)] font-bold text-[#0F1A2E] leading-[1.1] mb-6 font-['Sora'] max-w-2xl">
            Specialties We Support
          </h2>
          <p className="text-[#4A5568] text-lg max-w-xl leading-relaxed">
            We tailor our approach to the unique billing, coding, and compliance
            needs of each specialty.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="bg-white rounded-[18px] p-6 border border-[rgba(15,26,46,0.08)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[#2EC4B6]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#2EC4B6] transition-colors">
                <specialty.icon className="w-6 h-6 text-[#2EC4B6] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#0F1A2E] font-semibold text-lg mb-2 font-['Sora']">
                {specialty.title}
              </h3>
              <p className="text-[#4A5568] text-sm leading-relaxed">
                {specialty.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="btn-outline-dark inline-flex items-center gap-2"
          >
            See All Specialties
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Specialties;
