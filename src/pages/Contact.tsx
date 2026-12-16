import { useState, type FormEvent } from 'react';
import { Clock, MapPin, Phone, Send, Star, ExternalLink } from 'lucide-react';
import { BUSINESS, SERVICES, whatsappLink } from '@/business';
import { WhatsAppIcon } from '@/components/Layout';

type FormState = {
  name: string;
  phone: string;
  email: string;
  petType: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const PET_TYPES = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];

const INITIAL_STATE: FormState = {
  name: '',
  phone: '',
  email: '',
  petType: '',
  service: '',
  message: '',
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^[+\d][\d\s-]{7,14}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.petType) errors.petType = 'Please select your pet type.';
  if (!values.service) errors.service = 'Please select the service you are interested in.';
  if (!values.message.trim()) errors.message = 'Please tell us briefly about your enquiry.';
  return errors;
}

function buildWhatsAppMessage(values: FormState): string {
  return [
    `New enquiry from the ${BUSINESS.name} website:`,
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Pet Type: ${values.petType}`,
    `Service Interested In: ${values.service}`,
    `Message: ${values.message.trim()}`,
  ].join('\n');
}

export default function Contact() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const setField = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    window.open(whatsappLink(buildWhatsAppMessage(values)), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="bg-brand-50 py-16 sm:py-20">
        <div className="container-site">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Contact Us
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            We would love to hear from you
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-700">
            Send an enquiry, give us a call, or drop by the clinic — your pet's health journey
            starts with a simple hello.
          </p>
        </div>
      </section>

      <section className="container-site py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Enquiry form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-8 shadow-card sm:p-10">
              <h2 className="text-2xl font-semibold text-brand-900">Send an enquiry</h2>
              <p className="mt-2 text-sm text-brand-700">
                Fill in the details below and hit submit — we will open WhatsApp with your enquiry
                ready to send to us.
              </p>
              <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-brand-800">
                    Name <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    className="field-input"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="field-error">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-brand-800">
                    Phone Number <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className="field-input"
                    placeholder="e.g. +91 98765 43210"
                    value={values.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="field-error">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-brand-800">
                    Email Address <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="field-input"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="field-error">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="petType" className="mb-1.5 block text-sm font-semibold text-brand-800">
                    Pet Type <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="petType"
                    className="field-input"
                    value={values.petType}
                    onChange={(e) => setField('petType', e.target.value)}
                    aria-invalid={!!errors.petType}
                    aria-describedby={errors.petType ? 'petType-error' : undefined}
                  >
                    <option value="">Select pet type</option>
                    {PET_TYPES.map((pet) => (
                      <option key={pet} value={pet}>{pet}</option>
                    ))}
                  </select>
                  {errors.petType && (
                    <p id="petType-error" className="field-error">{errors.petType}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-brand-800">
                    Service Interested In <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="service"
                    className="field-input"
                    value={values.service}
                    onChange={(e) => setField('service', e.target.value)}
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((service) => (
                      <option key={service.slug} value={service.name}>{service.name}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  {errors.service && (
                    <p id="service-error" className="field-error">{errors.service}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-brand-800">
                    Message <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="field-input resize-y"
                    placeholder="Tell us briefly about your pet and how we can help…"
                    value={values.message}
                    onChange={(e) => setField('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="field-error">{errors.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <button type="submit" className="btn-whatsapp w-full sm:w-auto">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Enquiry
                  </button>
                  {submitted && (
                    <p className="mt-3 text-sm text-brand-700" role="status">
                      WhatsApp should have opened with your enquiry pre-filled — just press send
                      there. If it did not open, you can also reach us at{' '}
                      <a href={BUSINESS.phoneTel} className="font-semibold underline">{BUSINESS.phoneDisplay}</a>.
                    </p>
                  )}
                  <p className="mt-3 text-xs text-brand-500">
                    Your details go straight to our WhatsApp — nothing is stored on this website.
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Contact details */}
          <aside className="lg:col-span-2">
            <div className="rounded-3xl bg-brand-950 p-8 text-white sm:p-10">
              <h2 className="text-2xl font-semibold">Reach us directly</h2>
              <ul className="mt-8 space-y-6">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-cream-200">Call us</h3>
                    <a href={BUSINESS.phoneTel} className="mt-1 block text-sm hover:underline">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-cream-200">WhatsApp us</h3>
                    <a
                      href={whatsappLink(`Hello ${BUSINESS.name}, I have an enquiry about my pet.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm hover:underline"
                    >
                      Start a chat on WhatsApp
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-cream-200">Clinic hours</h3>
                    <p className="mt-1 text-sm">{BUSINESS.hours}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-cream-200">Find us</h3>
                    <p className="mt-1 text-sm">{BUSINESS.addressLine}</p>
                    <a
                      href={BUSINESS.googleProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-cream-200 underline underline-offset-4 hover:text-white"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Star className="h-5 w-5 fill-accent-400 text-accent-400" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-cream-200">Rated on Google</h3>
                    <p className="mt-1 text-sm">
                      {BUSINESS.rating.value}/5 – {BUSINESS.rating.count} Google Reviews
                    </p>
                    <a
                      href={BUSINESS.googleProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-cream-200 underline underline-offset-4 hover:text-white"
                    >
                      See our Google profile
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Map */}
        <div className="mt-14" aria-label="Clinic location on Google Maps">
          <iframe
            title={`${BUSINESS.name} location on Google Maps`}
            src={BUSINESS.googleMapsEmbed}
            className="h-80 w-full rounded-3xl border-0 shadow-card"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
