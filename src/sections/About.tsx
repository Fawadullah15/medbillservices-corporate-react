import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Users, Building2, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { x: '8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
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

  const highlights = [
    { icon: Award, text: 'Certified Billing Specialists' },
    { icon: Users, text: 'Dedicated Account Managers' },
    { icon: Building2, text: 'Nationwide Coverage' },
    { icon: TrendingUp, text: 'Proven Results' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#F6F7F9]"
    >
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[18px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
              <img
                src="/about_leader.jpg"
                alt="Sabahat Ali - Founder & CEO"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Name Card */}
            <div className="absolute -bottom-6 -right-6 lg:right-8 bg-[#1B2B40] text-[#F6F7F9] p-6 rounded-[18px] shadow-lg max-w-[280px]">
              <p className="font-bold text-xl font-['Sora'] mb-1">Sabahat Ali</p>
              <p className="text-[#2EC4B6] text-sm">Founder & CEO</p>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <span className="label-micro mb-4 block">ABOUT</span>
            <h2 className="text-[clamp(36px,4vw,56px)] font-bold text-[#0F1A2E] leading-[1.1] mb-6 font-['Sora']">
              About MedBillServices
            </h2>
            
            <p className="text-[#4A5568] text-lg leading-relaxed mb-6">
              We're a team of certified billing specialists, compliance analysts, 
              and healthcare technologists focused on one goal: your financial performance.
            </p>
            
            <p className="text-[#4A5568] leading-relaxed mb-8">
              Founded with a vision to transform healthcare revenue management, 
              MedBillServices LLC has grown into a trusted partner for practices 
              nationwide. Our expertise spans medical billing, credentialing, 
              compliance, and cutting-edge healthcare technology.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-white rounded-xl p-4 border border-[rgba(15,26,46,0.08)]"
                >
                  <item.icon className="w-5 h-5 text-[#2EC4B6]" />
                  <span className="text-[#0F1A2E] text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <button
              onClick={scrollToContact}
              className="btn-outline-dark flex items-center gap-2"
            >
              Meet the Leadership Team
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
