import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log('Contact form submitted:', data);
    alert('Thank you for your message! We typically respond within 24 hours during business days.');
    reset();
  };

  const inputClasses =
    'w-full px-4 py-3 bg-white border border-[rgba(0,119,182,0.2)] rounded-lg text-text-dark placeholder:text-text-secondary/50 focus:outline-none focus:border-bright-teal-blue focus:ring-1 focus:ring-bright-teal-blue/20 transition-colors text-sm';

  return (
    <main className="pt-[72px]">
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Contact Info */}
            <div>
              <ScrollReveal>
                <h1 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-8">
                  Get in Touch
                </h1>
              </ScrollReveal>

              <div className="space-y-6">
                <ScrollReveal delay={0.1}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-light-blue-tint flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-bright-teal-blue" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-text-dark text-sm mb-1">Address</h3>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        5 Oba Ademola Road II,<br />
                        Abeokuta 111101,<br />
                        Ogun State, Nigeria
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.15}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-light-blue-tint flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-bright-teal-blue" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-text-dark text-sm mb-1">Phone & WhatsApp</h3>
                      <p className="text-sm text-text-secondary">08141823724</p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-light-blue-tint flex items-center justify-center shrink-0">
                      <Mail size={18} className="text-bright-teal-blue" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-text-dark text-sm mb-1">Email Addresses</h3>
                      <div className="text-sm text-text-secondary space-y-1">
                        <p>info@algebratestingcenter.com</p>
                        <p>admin@algebratestingcenter.com</p>
                        <p>support@algebratestingcenter.com</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.25}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-light-blue-tint flex items-center justify-center shrink-0">
                      <Clock size={18} className="text-bright-teal-blue" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-text-dark text-sm mb-1">Business Hours</h3>
                      <div className="text-sm text-text-secondary space-y-1">
                        <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
                        <p>Saturday: 9:00 AM – 4:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Social Links */}
              <ScrollReveal delay={0.3}>
                <div className="mt-8 pt-6 border-t border-[rgba(0,119,182,0.15)]">
                  <h3 className="font-display font-semibold text-text-dark text-sm mb-3">Follow Us</h3>
                  <div className="flex items-center gap-3">
                    <a href="https://wa.me/2348141823724" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(0,119,182,0.2)] text-text-secondary hover:text-bright-teal-blue hover:border-bright-teal-blue transition-all" aria-label="WhatsApp">
                      <Phone size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(0,119,182,0.2)] text-text-secondary hover:text-bright-teal-blue hover:border-bright-teal-blue transition-all" aria-label="Instagram">
                      <Instagram size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(0,119,182,0.2)] text-text-secondary hover:text-bright-teal-blue hover:border-bright-teal-blue transition-all" aria-label="Facebook">
                      <Facebook size={18} />
                    </a>
                    <a href="mailto:info@algebratestingcenter.com" className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(0,119,182,0.2)] text-text-secondary hover:text-bright-teal-blue hover:border-bright-teal-blue transition-all" aria-label="Email">
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Contact Form */}
            <div>
              <ScrollReveal delay={0.2}>
                <div className="bg-off-white border border-[rgba(0,119,182,0.15)] rounded-large p-6 md:p-8">
                  <h2 className="font-display font-semibold text-lg text-text-dark mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">Full Name *</label>
                      <input {...register('name')} placeholder="John Doe" className={inputClasses} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">Email *</label>
                      <input {...register('email')} type="email" placeholder="you@email.com" className={inputClasses} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">Phone *</label>
                      <input {...register('phone')} type="tel" placeholder="0814XXXXXXX" className={inputClasses} />
                      {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">Subject *</label>
                      <input {...register('subject')} placeholder="How can we help?" className={inputClasses} />
                      {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">Message *</label>
                      <textarea {...register('message')} rows={4} placeholder="Your message..." className={`${inputClasses} resize-none`} />
                      {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                    </div>
                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-bright-teal-blue text-white font-semibold rounded-pill transition-all duration-300 hover:bg-blue-green hover:scale-[1.02] text-sm"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
