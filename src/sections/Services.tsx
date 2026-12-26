import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  FileText, 
  UserCheck, 
  Wallet, 
  XCircle, 
  Settings, 
  ShieldCheck, 
  HeadphonesIcon, 
  Calendar, 
  TrendingUp,
  RefreshCw
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: FileText,
    title: 'Medical Billing & Coding',
    description: 'Accurate CPT, ICD-10, and HCPCS coding with rigorous quality checks to maximize reimbursements and minimize denials.',
  },
  {
    icon: UserCheck,
    title: 'Credentialing & Enrollment',
    description: 'Complete payer enrollment and re-credentialing services to keep your providers active and payments flowing.',
  },
  {
    icon: Wallet,
    title: 'Accounts Receivable Management',
    description: 'Proactive follow-up on unpaid claims to reduce aging and accelerate cash flow for your practice.',
  },
  {
    icon: XCircle,
    title: 'Denial Management & Appeals',
    description: 'Expert analysis and appeals of denied claims to recover revenue that others might write off.',
  },
  {
    icon: Settings,
    title: 'Practice Management Consulting',
    description: 'Strategic guidance to optimize workflows, reduce costs, and improve operational efficiency.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & Audit Support',
    description: 'HIPAA-compliant processes with proactive audit preparation and risk mitigation strategies.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Virtual Assistant / Scheduler',
    description: 'Dedicated virtual support for appointment scheduling, patient communication, and administrative tasks.',
  },
  {
    icon: Calendar,
    title: 'Patient Help Desk',
    description: 'Professional patient support for billing inquiries, payment plans, and account questions.',
  },
  {
    icon: TrendingUp,
    title: 'SEO Marketing for Healthcare',
    description: 'Digital marketing strategies to increase your online visibility and attract more patients.',
  },
  {
    icon: RefreshCw,
    title: 'Full Revenue Cycle Management',
    description: 'End-to-end RCM solutions from patient registration to final payment collection.',
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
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

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.06,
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
      id="services"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#1B2B40]"
    >
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="label-micro mb-4 block">OUR SERVICES</span>
          <h2 className="text-[clamp(36px,4vw,56px)] font-bold text-[#F6F7F9] leading-[1.1] mb-6 font-['Sora'] max-w-3xl mx-auto">
            Complete Revenue Cycle Solutions
          </h2>
          <p className="text-[#A9B3C2] text-lg max-w-2xl mx-auto leading-relaxed">
            From billing to compliance, we provide end-to-end services designed to 
            maximize your revenue and streamline your operations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="bg-[#243652] rounded-[18px] p-6 border border-[rgba(246,247,249,0.08)] hover:border-[#2EC4B6]/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[#2EC4B6]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#2EC4B6]/20 transition-colors">
                <service.icon className="w-6 h-6 text-[#2EC4B6]" />
              </div>
              <h3 className="text-[#F6F7F9] font-semibold text-lg mb-3 font-['Sora'] leading-tight">
                {service.title}
              </h3>
              <p className="text-[#A9B3C2] text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <button 
                onClick={scrollToContact}
                className="text-[#2EC4B6] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="btn-primary inline-flex items-center gap-2"
          >
            Get a Custom Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
