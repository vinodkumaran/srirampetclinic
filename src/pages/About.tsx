import { Link } from 'react-router-dom';
import { Phone, PawPrint, MapPin } from 'lucide-react';
import { BUSINESS, generalEnquiryMessage, whatsappLink } from '@/business';
import { WhatsAppIcon } from '@/components/Layout';

const STORY_IMAGE =
  'https://images.pexels.com/photos/7469274/pexels-photo-7469274.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const TEAM_IMAGE =
  'https://images.pexels.com/photos/6816859/pexels-photo-6816859.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const VALUES = [
  {
    title: 'Compassion first',
    text: 'Every animal that walks through our door is treated like family — calm hands, soft voices, zero rush.',
  },
  {
    title: 'Clean and safe facility',
    text: 'Hygienic examination and treatment areas, properly sterilised instruments and careful infection control.',
  },
  {
    title: 'Transparent guidance',
    text: 'We explain the diagnosis, the options and the costs in plain language, so you can decide with confidence.',
  },
  {
    title: 'Care beyond the visit',
    text: 'Follow-up advice, vaccination reminders and a WhatsApp message away whenever you have a concern.',
  },
];

const STATS = [
  { value: `${BUSINESS.rating.value}/5`, label: 'Google rating' },
  { value: `${BUSINESS.rating.count}+`, label: 'Google reviews' },
  { value: 'Thiruverkadu', label: 'Our neighbourhood' },
  { value: 'Thousands', label: 'of pets cared for' },
];

export default function About() {
  return (
    <>
      <section className="bg-brand-50 py-16 sm:py-20">
        <div className="container-site">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">About Us</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            A neighbourhood clinic where pets are treated like family
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-700">
            Sriram Pet Clinic cares for {BUSINESS.city}'s dogs, cats, birds and small pets with one
            simple belief: great veterinary care combines medical skill with genuine kindness.
          </p>
        </div>
      </section>

      <section className="container-site py-16 sm:py-20" aria-labelledby="story-heading">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="story-heading" className="text-3xl font-semibold sm:text-4xl">
              Our story
            </h2>
            <div className="mt-6 space-y-4 text-brand-700">
              <p>
                Sriram Pet Clinic in Thiruverkadu was started with a modest consultation room and a
                big promise: to make quality veterinary care approachable for every pet parent in
                {BUSINESS.city}.
              </p>
              <p>
                What began as a small neighbourhood practice has grown through word of mouth — one
                wagging tail at a time. Today we handle everything from first puppy check-ups and
                vaccination schedules to surgeries, diagnostics and urgent emergencies.
              </p>
              <p>
                Through it all, our approach has never changed: listen carefully to the pet parent,
                examine the patient thoroughly, and recommend only what we would choose for our own
                pets.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-brand-50 p-4 text-center">
                  <dt className="order-2 mt-1 block text-xs font-medium text-brand-600">
                    {stat.label}
                  </dt>
                  <dd className="font-heading text-2xl font-semibold text-brand-800">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={STORY_IMAGE}
            alt="Veterinarian and volunteers caring for a dog during a check-up at our clinic"
            loading="lazy"
            className="h-full max-h-[480px] w-full rounded-3xl object-cover shadow-card"
          />
        </div>
      </section>

      <section className="bg-brand-950 py-16 text-white sm:py-20" aria-labelledby="team-heading">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img
            src={TEAM_IMAGE}
            alt="Veterinarian carefully examining a fluffy white cat at the clinic"
            loading="lazy"
            className="h-full max-h-[440px] w-full rounded-3xl object-cover"
          />
          <div>
            <h2 id="team-heading" className="text-3xl font-semibold sm:text-4xl">
              Experienced hands, gentle hearts
            </h2>
            <p className="mt-6 text-brand-100">
              Our veterinarian brings years of clinical experience across general practice,
              surgery and emergency care, supported by a trained assistive team that knows how to
              keep even the most nervous patient at ease.
            </p>
            <p className="mt-4 text-brand-100">
              We treat every species that comes through our door — dogs, cats, rabbits, birds and
              other small companions — and we keep learning so your pets benefit from modern,
              evidence-based veterinary medicine.
            </p>
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-20" aria-labelledby="values-heading">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            What we stand for
          </p>
          <h2 id="values-heading" className="mt-2 text-3xl font-semibold sm:text-4xl">
            The values behind every visit
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lift"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                <PawPrint className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-900">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-700">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site pb-20">
        <div className="rounded-3xl bg-brand-600 px-8 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">Come say hello</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">
            Bring your pet in for a check-up, or simply reach out with a question — we are always
            happy to help.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={BUSINESS.phoneTel} className="btn-primary !bg-white !text-brand-800 hover:!bg-cream-100">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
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
            <Link
              to="/contact-us"
              className="btn-outline !border-white/40 !bg-transparent !text-white hover:!bg-white/10"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
