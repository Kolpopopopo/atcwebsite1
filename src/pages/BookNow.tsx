import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import ScrollReveal from '../components/ScrollReveal';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  examType: z.string().min(1, 'Please select an exam type'),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookNow() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = (data: BookingFormData) => {
    console.log('Booking submitted:', data);
    alert('Your appointment request has been submitted! We will contact you shortly to confirm.');
    reset();
  };

  const inputClasses =
    'w-full px-4 py-3 bg-deep-twilight border border-[rgba(0,180,216,0.3)] rounded-lg text-light-cyan placeholder:text-frosted-blue/30 focus:outline-none focus:border-sky-aqua focus:ring-1 focus:ring-sky-aqua/30 transition-colors text-sm';

  const labelClasses = 'block text-sm font-medium text-frosted-blue mb-1.5';

  return (
    <main className="pt-[72px] min-h-screen bg-deep-twilight">
      <div className="max-w-[480px] mx-auto px-4 sm:px-6 py-12 md:py-16">
        <ScrollReveal>
          <div className="text-center mb-8">
            <h1 className="font-display font-bold text-[clamp(1.75rem,3vw,2rem)] text-light-cyan tracking-[-0.02em] mb-2">
              Book an Appointment
            </h1>
            <p className="text-frosted-blue/60 text-sm">
              Schedule a consultation or exam registration appointment.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="bg-[rgba(2,62,138,0.3)] border border-[rgba(0,180,216,0.3)] rounded-large p-6 md:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className={labelClasses}>Full Name *</label>
                <input {...register('name')} placeholder="John Doe" className={inputClasses} />
                {errors.name && <p className="mt-1 text-xs text-sky-aqua">{errors.name.message}</p>}
              </div>

              <div>
                <label className={labelClasses}>Email *</label>
                <input {...register('email')} type="email" placeholder="you@email.com" className={inputClasses} />
                {errors.email && <p className="mt-1 text-xs text-sky-aqua">{errors.email.message}</p>}
              </div>

              <div>
                <label className={labelClasses}>Phone *</label>
                <input {...register('phone')} type="tel" placeholder="0814XXXXXXX" className={inputClasses} />
                {errors.phone && <p className="mt-1 text-xs text-sky-aqua">{errors.phone.message}</p>}
              </div>

              <div>
                <label className={labelClasses}>Preferred Date *</label>
                <input {...register('preferredDate')} type="date" className={inputClasses} />
                {errors.preferredDate && <p className="mt-1 text-xs text-sky-aqua">{errors.preferredDate.message}</p>}
              </div>

              <div>
                <label className={labelClasses}>Exam Type *</label>
                <select {...register('examType')} className={inputClasses}>
                  <option value="">-- Select Exam --</option>
                  <option value="ielts">IELTS</option>
                  <option value="pte">PTE Academic</option>
                  <option value="celpip">CELPIP</option>
                  <option value="toefl">TOEFL iBT</option>
                  <option value="gre">GRE General Test</option>
                </select>
                {errors.examType && <p className="mt-1 text-xs text-sky-aqua">{errors.examType.message}</p>}
              </div>

              <div>
                <label className={labelClasses}>Notes (Optional)</label>
                <textarea
                  {...register('notes')}
                  rows={3}
                  placeholder="Any additional information..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3.5 bg-bright-teal-blue text-white font-semibold rounded-pill transition-all duration-300 hover:bg-blue-green hover:scale-[1.02] text-sm mt-2"
              >
                Book Now
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
