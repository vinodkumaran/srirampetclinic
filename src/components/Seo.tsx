import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS, SITE_URL } from '@/business';

const META: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${BUSINESS.name} | Pet Clinic in Thiruverkadu, Chennai`,
    description:
      'Trusted pet clinic in Thiruverkadu, Chennai for consultations, vaccinations, surgery, diagnostics and grooming. Rated 4.6/5 by 128 pet owners on Google. Call or WhatsApp us today.',
  },
  '/about-us': {
    title: `About Us | ${BUSINESS.name}, Thiruverkadu, Chennai`,
    description:
      'Meet the team behind Sriram Pet Clinic in Thiruverkadu, Chennai. Compassionate, honest veterinary care for dogs, cats, birds and small pets.',
  },
  '/contact-us': {
    title: `Contact Us | ${BUSINESS.name}, Thiruverkadu, Chennai`,
    description:
      'Send an enquiry via WhatsApp, call +91 99624 15779 or visit Sriram Pet Clinic in Thiruverkadu, Chennai. Find our opening hours, location map and enquiry form here.',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({ path }: { path: string }) {
  const { pathname } = useLocation();
  const meta = META[pathname] ?? META['/'];

  useEffect(() => {
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', 'index, follow');
    upsertLink('canonical', `${SITE_URL}${path === '/' ? '' : path}`);

    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', BUSINESS.name);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:url', `${SITE_URL}${path === '/' ? '' : path}`);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
  }, [path, meta.title, meta.description]);

  return null;
}

/** Static LocalBusiness JSON-LD, injected once at app start. */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description:
      'Pet clinic in Thiruverkadu, Chennai offering veterinary consultations, vaccinations, surgery, diagnostics, grooming and emergency care for dogs, cats, birds and small pets.',
    url: SITE_URL,
    telephone: '+919962415779',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        '42, 3rd St, opposite to Gayathri Hospital, Sakthi Vinayagar Nagar, Balaji Nagar, Thiruverkadu',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600077',
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Su 09:00-21:00',
    priceRange: '₹₹',
    hasMap: BUSINESS.googleProfileUrl,
    sameAs: [BUSINESS.googleProfileUrl],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.rating.value,
      reviewCount: BUSINESS.rating.count,
      bestRating: '5',
      worstRating: '1',
    },
  };
}
