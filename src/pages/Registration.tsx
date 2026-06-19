import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import ScrollReveal from '../components/ScrollReveal';

const registrationSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  examType: z.string().min(1, 'Please select an exam type'),
  testDate: z.string().min(1, 'Please select a preferred test date'),
  lectureInterest: z.string().optional(),
  duration: z.string().optional(),
  heardFrom: z.string().optional(),
  notes: z.string().optional(),
  agreement: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export default function Registration() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = (data: RegistrationFormData) => {
    console.log('Registration submitted:', data);
    alert('Thank you for your registration! We will contact you shortly to confirm your booking.');
    reset();
  };

  const inputClasses =
    'w-full px-4 py-3 bg-deep-twilight border border-[rgba(0,180,216,0.3)] rounded-lg text-light-cyan placeholder:text-frosted-blue/30 focus:outline-none focus:border-sky-aqua focus:ring-1 focus:ring-sky-aqua/30 transition-colors text-sm';

  const labelClasses = 'block text-sm font-medium text-frosted-blue mb-1.5';

  return (
    <main className="pt-[72px] min-h-screen bg-deep-twilight">
      <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-12 md:py-16">
        <ScrollReveal>
          <div className="bg-[rgba(2,62,138,0.3)] border border-[rgba(0,180,216,0.3)] rounded-large p-6 md:p-10">
            <h1 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] text-light-cyan tracking-[-0.02em] mb-6 text-center">
              Exam Registration
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className={labelClasses}>Full Name *</label>
                <input {...register('fullName')} placeholder="John Doe" className={inputClasses} />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-sky-aqua flex items-center gap-1">
                    <span className="text-red-400">*</span> {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className={labelClasses}>Email Address *</label>
                <input {...register('email')} type="email" placeholder="you@email.com" className={inputClasses} />
                {errors.email && (
                  <p className="mt-1 text-xs text-sky-aqua flex items-center gap-1">
                    <span className="text-red-400">*</span> {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className={labelClasses}>Phone Number *</label>
                <input {...register('phone')} type="tel" placeholder="0814XXXXXXX" className={inputClasses} />
                {errors.phone && (
                  <p className="mt-1 text-xs text-sky-aqua flex items-center gap-1">
                    <span className="text-red-400">*</span> {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Exam Type */}
              <div>
                <label className={labelClasses}>Exam Type *</label>
                <select {...register('examType')} className={inputClasses}>
                  <option value="">-- Select Exam --</option>
                  <option value="ielts-academic">IELTS (Academic)</option>
                  <option value="ielts-general">IELTS (General Training)</option>
                  <option value="pte">PTE Academic</option>
                  <option value="celpip-general">CELPIP (General)</option>
                  <option value="celpip-ls">CELPIP (LS)</option>
                  <option value="toefl">TOEFL iBT</option>
                  <option value="gre">GRE General Test</option>
                </select>
                {errors.examType && (
                  <p className="mt-1 text-xs text-sky-aqua flex items-center gap-1">
                    <span className="text-red-400">*</span> {errors.examType.message}
                  </p>
                )}
              </div>

              {/* Test Date */}
              <div>
                <label className={labelClasses}>Preferred Test Date *</label>
                <input {...register('testDate')} type="date" className={inputClasses} />
                {errors.testDate && (
                  <p className="mt-1 text-xs text-sky-aqua flex items-center gap-1">
                    <span className="text-red-400">*</span> {errors.testDate.message}
                  </p>
                )}
              </div>

              {/* Lecture Interest */}
              <div>
                <label className={labelClasses}>Lecture Program Interest</label>
                <div className="space-y-2 mt-2">
                  {[
                    { value: 'lectures', label: 'I need lecture preparation' },
                    { value: 'registration-only', label: 'I only need registration' },
                    { value: 'both', label: 'I need both registration + lectures' },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        {...register('lectureInterest')}
                        type="radio"
                        value={option.value}
                        className="w-4 h-4 accent-bright-teal-blue"
                      />
                      <span className="text-sm text-frosted-blue/80">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className={labelClasses}>Lecture Duration Preference</label>
                <select {...register('duration')} className={inputClasses}>
                  <option value="">-- Select Duration --</option>
                  <option value="2-week">2-Week Crash Course</option>
                  <option value="4-week">4-Week Standard</option>
                  <option value="8-week">8-Week Intensive</option>
                  <option value="none">No lectures needed</option>
                </select>
              </div>

              {/* How did you hear */}
              <div>
                <label className={labelClasses}>How did you hear about us?</label>
                <select {...register('heardFrom')} className={inputClasses}>
                  <option value="">-- Select --</option>
                  <option value="social">Social Media</option>
                  <option value="friend">Friend/Family</option>
                  <option value="bestbrain">BestBrain Academy</option>
                  <option value="google">Google Search</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className={labelClasses}>Additional Notes / Special Requirements</label>
                <textarea
                  {...register('notes')}
                  rows={3}
                  placeholder="Any special requirements or questions..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              {/* Agreement */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    {...register('agreement')}
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 accent-bright-teal-blue"
                  />
                  <span className="text-sm text-frosted-blue/70">
                    I agree to the terms and conditions and refund policy
                  </span>
                </label>
                {errors.agreement && (
                  <p className="mt-1 text-xs text-sky-aqua flex items-center gap-1">
                    <span className="text-red-400">*</span> {errors.agreement.message}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-[2] px-6 py-3 bg-bright-teal-blue text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-green hover:scale-[1.02] text-sm"
                >
                  Submit Registration
                </button>
                <button
                  type="button"
                  onClick={() => reset()}
                  className="flex-1 px-6 py-3 bg-french-blue text-frosted-blue font-medium rounded-lg transition-all duration-300 hover:bg-french-blue/80 text-sm"
                >
                  Clear Form
                </button>
              </div>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
