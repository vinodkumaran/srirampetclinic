import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X, Star, MapPin } from 'lucide-react';
import { BUSINESS, generalEnquiryMessage, whatsappLink } from '@/business';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/contact-us', label: 'Contact Us' },
];

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.2-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export { WhatsAppIcon };

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(generalEnquiryMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 font-semibold text-[#0b3d1f] shadow-lift transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm sm:inline">Chat on WhatsApp</span>
    </a>
  );
}

function RatingBadge({ light = false }: { light?: boolean }) {
  return (
    <a
      href={BUSINESS.googleProfileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-semibold ${
        light ? 'text-white' : 'text-brand-800'
      }`}
    >
      <Star className="h-4 w-4 fill-accent-400 text-accent-400" aria-hidden="true" />
      {BUSINESS.rating.value}/5 · {BUSINESS.rating.count} Google Reviews
    </a>
  );
}

export { RatingBadge };

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-brand-100 bg-cream-50/90 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${BUSINESS.name} home`}>
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-brand-100">
              <img src="/dog_logo.png" alt="Sriram Pet Clinic logo" className="h-full w-full object-cover" />
            </span>
            <span className="font-heading text-lg font-semibold leading-tight text-brand-900">
              {BUSINESS.name}
              <span className="block text-xs font-body font-medium text-brand-500">
                Veterinary Clinic, {BUSINESS.city}
              </span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-brand-100 text-brand-800'
                      : 'text-brand-700 hover:bg-brand-50 hover:text-brand-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href={BUSINESS.phoneTel} className="btn-outline !px-4 !py-2">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={whatsappLink(generalEnquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp !px-4 !py-2"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 text-brand-800 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-brand-100 bg-cream-50 md:hidden">
            <nav aria-label="Mobile navigation" className="container-site flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold ${
                      isActive ? 'bg-brand-100 text-brand-800' : 'text-brand-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <a href={BUSINESS.phoneTel} className="btn-outline">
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
                <div className="mt-1 flex items-center justify-center gap-2 text-xs text-brand-600">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {BUSINESS.addressLine}
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-20 bg-brand-950 text-brand-100">
        <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-white/20">
                <img src="/dog_logo.png" alt="Sriram Pet Clinic logo" className="h-full w-full object-cover" />
              </span>
              <span className="font-heading text-lg font-semibold text-white">
                {BUSINESS.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-200">
              {BUSINESS.tagline}. Serving pet parents across {BUSINESS.city} with honest advice,
              gentle handling and complete veterinary care.
            </p>
            <div className="mt-5">
              <RatingBadge light />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-brand-200 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-200 transition-colors hover:text-white"
                >
                  Google Business Profile
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Reach Us</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-200">
              <li>
                <a href={BUSINESS.phoneTel} className="flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {BUSINESS.addressLine}
              </li>
              <li>{BUSINESS.hours}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-brand-900">
          <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-brand-300 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
            </p>
            <p>Veterinary care for dogs, cats, birds & small pets in {BUSINESS.city}</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
