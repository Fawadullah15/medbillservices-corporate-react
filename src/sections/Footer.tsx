import { ArrowRight, Phone, Mail, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const companyLinks = [
    { label: 'About', href: '#about' },
    { label: 'Careers', href: '#contact' },
    { label: 'Partners', href: '#contact' },
  ];

  const serviceLinks = [
    { label: 'RCM', href: '#services' },
    { label: 'Credentialing', href: '#services' },
    { label: 'Compliance', href: '#services' },
    { label: 'Technology', href: '#services' },
  ];

  return (
    <footer className="relative w-full bg-[#0F1A2E]">
      {/* CTA Band */}
      <div className="border-b border-[rgba(246,247,249,0.1)]">
        <div className="px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto text-center">
          <h2 className="text-[clamp(32px,4vw,52px)] font-bold text-[#F6F7F9] leading-[1.1] mb-4 font-['Sora']">
            Partner in Financial Health
          </h2>
          <p className="text-[#A9B3C2] text-lg max-w-2xl mx-auto mb-8">
            Precision billing. Faster reimbursements. Financial stability for your practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('#contact')}
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Schedule Your Free Audit
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="px-6 lg:px-12 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#2EC4B6] rounded-xl flex items-center justify-center">
                <span className="text-[#0F1A2E] font-bold text-xl font-['Sora']">MBS</span>
              </div>
              <span className="text-[#F6F7F9] font-semibold text-xl font-['Sora']">
                MedBillServices
              </span>
            </div>
            <p className="text-[#A9B3C2] leading-relaxed mb-6 max-w-sm">
              Premium medical billing and revenue cycle management services for 
              healthcare providers nationwide.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-[#243652] rounded-lg flex items-center justify-center hover:bg-[#2EC4B6] transition-colors group"
              >
                <Linkedin className="w-5 h-5 text-[#A9B3C2] group-hover:text-[#0F1A2E]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#243652] rounded-lg flex items-center justify-center hover:bg-[#2EC4B6] transition-colors group"
              >
                <Twitter className="w-5 h-5 text-[#A9B3C2] group-hover:text-[#0F1A2E]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#243652] rounded-lg flex items-center justify-center hover:bg-[#2EC4B6] transition-colors group"
              >
                <Facebook className="w-5 h-5 text-[#A9B3C2] group-hover:text-[#0F1A2E]" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-[#F6F7F9] font-semibold mb-4 font-['Sora']">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#A9B3C2] hover:text-[#2EC4B6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-[#F6F7F9] font-semibold mb-4 font-['Sora']">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#A9B3C2] hover:text-[#2EC4B6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#F6F7F9] font-semibold mb-4 font-['Sora']">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@medbillservicesllc.com"
                  className="flex items-center gap-3 text-[#A9B3C2] hover:text-[#2EC4B6] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">info@medbillservicesllc.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+15123684587"
                  className="flex items-center gap-3 text-[#A9B3C2] hover:text-[#2EC4B6] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+1 (512) 368-4587</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-[#A9B3C2]">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span className="text-sm">
                    10411 Oak Forest Way STE 43<br />
                    New Braunfels, TX 78132
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Bar */}
      <div className="border-t border-[rgba(246,247,249,0.1)]">
        <div className="px-6 lg:px-12 py-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#A9B3C2] text-sm">
            © 2026 MedBillServices LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#A9B3C2] text-sm hover:text-[#2EC4B6] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#A9B3C2] text-sm hover:text-[#2EC4B6] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
