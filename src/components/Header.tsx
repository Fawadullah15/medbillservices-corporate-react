import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Specialties', href: '#specialties' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#1B2B40]/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-[#2EC4B6] rounded-lg flex items-center justify-center">
                <span className="text-[#0F1A2E] font-bold text-lg font-['Sora']">MBS</span>
              </div>
              <span className="hidden sm:block text-[#F6F7F9] font-semibold text-lg font-['Sora']">
                MedBillServices
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-[#A9B3C2] hover:text-[#F6F7F9] transition-colors duration-300 text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA & Phone */}
            <div className="flex items-center gap-4">
              <a
                href="tel:+15123684587"
                className="lg:hidden flex items-center gap-2 text-[#2EC4B6]"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="hidden sm:flex btn-primary text-sm"
              >
                Schedule Free Audit
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-[#F6F7F9] p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#1B2B40] transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-[#F6F7F9] text-2xl font-semibold font-['Sora'] hover:text-[#2EC4B6] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+15123684587"
            className="flex items-center gap-2 text-[#2EC4B6] text-xl mt-4"
          >
            <Phone className="w-5 h-5" />
            <span>+1 (512) 368-4587</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="btn-primary mt-4"
          >
            Schedule Free Audit
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
