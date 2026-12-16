import { Link } from 'react-router-dom';
import { Phone, Star, MapPin, Clock, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { BUSINESS, SERVICES, enquiryMessageFor, generalEnquiryMessage, whatsappLink } from '@/business';
import { RatingBadge, WhatsAppIcon } from '@/components/Layout';

const HERO_IMAGE =
  'https://images.pexels.com/photos/7470634/pexels-photo-7470634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const WHY_US = [
  {
    icon: HeartHandshake,
    title: 'Gentle, fear-free handling',
    text: 'We take time with every pet, so even anxious dogs and cats leave with their tails and spirits up.',
  },
  {
    icon: Stethoscope,
    title: 'Experienced veterinarian',
    text: 'Years of hands-on clinical experience across consultations, surgery and critical care.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest advice, fair pricing',
    text: 'Only the tests and treatments your pet actually needs — explained clearly, priced fairly.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <img
          src={HERO_IMAGE}
          alt="Veterinarian gently examining a dog during a check-up at our Chennai pet clinic"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/40" />
        <div className="container-site relative flex min-h-[560px] flex-col justify-center py-20 lg:min-h-[640px]">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cream-200 ring-1 ring-white/20">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Trusted pet clinic in {BUSINESS.city}
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Expert care for the pets who own your heart
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
              From first vaccinations to urgent care, {BUSINESS.name} keeps the dogs, cats, birds
              and small pets of {BUSINESS.city} healthy, happy and thriving.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={BUSINESS.phoneTel} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={whatsappLink(generalEnquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon />
                WhatsApp Us
              </a>
            </div>
            <div className="mt-8">
              <RatingBadge light />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-site py-20" aria-labelledby="services-heading">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            What we do
          </p>
          <h2 id="services-heading" className="mt-2 text-3xl font-semibold sm:text-4xl">
            Complete veterinary care under one roof
          </h2>
          <p className="mt-4 text-brand-700">
            Enquire about any service directly on WhatsApp — your message arrives pre-filled, and
            we reply as quickly as we can.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-brand-900">{service.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-700">
                  {service.description}
                </p>
                <a
                  href={whatsappLink(enquiryMessageFor(service.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#128C4A] transition-colors hover:text-[#0b6b38]"
                >
                  <WhatsAppIcon />
                  Enquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-brand-50 py-20" aria-labelledby="why-heading">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Why pet parents choose us
            </p>
            <h2 id="why-heading" className="mt-2 text-3xl font-semibold sm:text-4xl">
              Care we would want for our own pets
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WHY_US.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-card">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-700">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit strip */}
      <section className="container-site py-20" aria-labelledby="visit-heading">
        <div className="overflow-hidden rounded-3xl bg-brand-900 text-white">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <h2 id="visit-heading" className="text-3xl font-semibold sm:text-4xl">
                Planning a visit?
              </h2>
              <p className="mt-4 max-w-md text-brand-100">
                Walk in during clinic hours, call ahead, or send us a WhatsApp message — whatever
                is easiest for you and your pet.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={BUSINESS.phoneTel} className="btn-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
                <Link to="/contact-us" className="btn-outline !border-white/30 !bg-transparent !text-white hover:!bg-white/10">
                  Send an Enquiry
                </Link>
              </div>
            </div>
            <dl className="grid content-start gap-5 rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-cream-200">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Hours
                </dt>
                <dd className="mt-1.5 text-sm text-brand-100">{BUSINESS.hours}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-cream-200">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Phone
                </dt>
                <dd className="mt-1.5 text-sm text-brand-100">
                  <a href={BUSINESS.phoneTel} className="hover:underline">
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="flex items-center gap-2 text-sm font-semibold text-cream-200">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Location
                </dt>
                <dd className="mt-1.5 text-sm text-brand-100">
                  {BUSINESS.addressLine}
                  <a
                    href={BUSINESS.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm font-semibold text-cream-200 underline underline-offset-4 hover:text-white"
                  >
                    Find us on Google Maps
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
