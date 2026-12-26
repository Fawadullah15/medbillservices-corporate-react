import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    practice: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftContentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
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
        formCardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', practice: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#1B2B40]"
    >
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Content */}
          <div ref={leftContentRef}>
            <span className="label-micro mb-4 block">CONTACT</span>
            <h2 className="text-[clamp(36px,4vw,56px)] font-bold text-[#F6F7F9] leading-[1.1] mb-6 font-['Sora']">
              Ready to Optimize Your Revenue Cycle?
            </h2>
            <p className="text-[#A9B3C2] text-lg leading-relaxed mb-10">
              Tell us about your practice. We'll respond within one business day 
              with a customized solution for your needs.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <a
                href="mailto:info@medbillservicesllc.com"
                className="flex items-center gap-4 text-[#F6F7F9] hover:text-[#2EC4B6] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#243652] rounded-xl flex items-center justify-center group-hover:bg-[#2EC4B6]/20 transition-colors">
                  <Mail className="w-5 h-5 text-[#2EC4B6]" />
                </div>
                <div>
                  <p className="text-sm text-[#A9B3C2]">Email</p>
                  <p className="font-medium">info@medbillservicesllc.com</p>
                </div>
              </a>

              <a
                href="tel:+15123684587"
                className="flex items-center gap-4 text-[#F6F7F9] hover:text-[#2EC4B6] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#243652] rounded-xl flex items-center justify-center group-hover:bg-[#2EC4B6]/20 transition-colors">
                  <Phone className="w-5 h-5 text-[#2EC4B6]" />
                </div>
                <div>
                  <p className="text-sm text-[#A9B3C2]">Phone</p>
                  <p className="font-medium">+1 (512) 368-4587</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-[#F6F7F9]">
                <div className="w-12 h-12 bg-[#243652] rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#2EC4B6]" />
                </div>
                <div>
                  <p className="text-sm text-[#A9B3C2]">Address</p>
                  <p className="font-medium">10411 Oak Forest Way STE 43</p>
                  <p className="text-[#A9B3C2]">New Braunfels, TX 78132</p>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-[18px] overflow-hidden h-[200px] bg-[#243652]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3475.1234567890123!2d-98.12345678901234!3d29.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDA3JzI0LjQiTiA5OMKwMDcnMjQuNCJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MedBillServices Location"
              />
            </div>
          </div>

          {/* Form Card */}
          <div ref={formCardRef} className="card-editorial p-8 lg:p-10">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-[#2EC4B6]/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-[#2EC4B6]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F1A2E] mb-2 font-['Sora']">
                  Thank You!
                </h3>
                <p className="text-[#4A5568]">
                  We've received your message and will get back to you within one business day.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-[#0F1A2E] mb-6 font-['Sora']">
                  Schedule Your Free Audit
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[#0F1A2E]">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        required
                        className="bg-white border-[rgba(15,26,46,0.14)] text-[#0F1A2E] placeholder:text-[#A9B3C2]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="practice" className="text-[#0F1A2E]">Practice Name</Label>
                      <Input
                        id="practice"
                        name="practice"
                        value={formData.practice}
                        onChange={handleChange}
                        placeholder="Smith Medical Group"
                        required
                        className="bg-white border-[rgba(15,26,46,0.14)] text-[#0F1A2E] placeholder:text-[#A9B3C2]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#0F1A2E]">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="bg-white border-[rgba(15,26,46,0.14)] text-[#0F1A2E] placeholder:text-[#A9B3C2]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-[#0F1A2E]">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                        required
                        className="bg-white border-[rgba(15,26,46,0.14)] text-[#0F1A2E] placeholder:text-[#A9B3C2]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-[#0F1A2E]">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your practice and how we can help..."
                      rows={4}
                      className="bg-white border-[rgba(15,26,46,0.14)] text-[#0F1A2E] placeholder:text-[#A9B3C2] resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Schedule Your Free Audit
                  </Button>

                  <p className="text-xs text-[#4A5568] text-center">
                    By submitting, you agree to our privacy policy. We'll never share your information.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
