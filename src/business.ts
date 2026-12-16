/**
 * Single source of truth for all business details used across the site.
 * Update values here once real details are confirmed — every page,
 * schema block and WhatsApp link picks them up automatically.
 */

export const BUSINESS = {
  name: 'Sriram Pet Clinic',
  legalName: 'Sriram Pet Clinic, Thiruverkadu, Chennai',
  tagline: 'Compassionate veterinary care for your beloved pets',
  phoneDisplay: '+91 99624 15779',
  phoneTel: 'tel:+919962415779',
  whatsappNumber: '919962415779',
  whatsappUrl: 'https://wa.me/919962415779',
  googleProfileUrl: 'https://share.google/nR1T4S1x6YRqSQVf7',
  googleMapsEmbed:
    'https://www.google.com/maps?q=Sriram%20Pet%20Clinic%2C%20Thiruverkadu%2C%20Chennai&output=embed',
  rating: { value: '4.6', count: 128 },
  city: 'Chennai',
  locality: 'Thiruverkadu, Chennai',
  // Placeholder until confirmed with the owner.
  hours: 'Open all days, 9:00 AM – 9:00 PM',
  addressLine:
    '42, 3rd St, opposite to Gayathri Hospital, Sakthi Vinayagar Nagar, Balaji Nagar, Thiruverkadu, Tamil Nadu 600077',
} as const;

/** Canonical site URL used for SEO tags, sitemap and robots. Replace with the real domain at launch. */
export const SITE_URL = 'https://www.srirampetclinic.com';

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'consultation',
    name: 'General Consultation',
    short: 'Thorough nose-to-tail health checks by an experienced veterinarian.',
    description:
      'Complete physical examinations for dogs, cats, birds and small pets — early detection, honest advice and a clear treatment plan every visit.',
    image:
      'https://images.pexels.com/photos/6235231/pexels-photo-6235231.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Veterinarian in scrubs examining a dog with a stethoscope at the clinic',
  },
  {
    slug: 'vaccination',
    name: 'Vaccination & Deworming',
    short: 'All core and optional vaccines, on schedule with reminder follow-ups.',
    description:
      'Puppy and kitten vaccination programmes, rabies and booster shots, plus routine deworming — all recorded so you never miss a due date.',
    image:
      'https://images.pexels.com/photos/33394308/pexels-photo-33394308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Small kitten receiving veterinary care during a clinic visit',
  },
  {
    slug: 'surgery',
    name: 'Surgery & Sterilization',
    short: 'Safe spay, neuter and soft-tissue surgeries with careful monitoring.',
    description:
      'Spaying and neutering, wound repair and other soft-tissue procedures performed with modern anaesthesia protocols and attentive recovery care.',
    image:
      'https://images.pexels.com/photos/7468978/pexels-photo-7468978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Veterinarian wearing a mask examining a dog during a clinical procedure',
  },
  {
    slug: 'diagnostics',
    name: 'Diagnostics & Lab',
    short: 'In-house blood work, pathology and imaging for faster answers.',
    description:
      'Blood tests, faecal and skin examinations and other diagnostic work done in-house, so your pet starts the right treatment sooner.',
    image:
      'https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Veterinarian checking a Pomeranian dog using a stethoscope in a clinic setting',
  },
  {
    slug: 'grooming',
    name: 'Bath & Grooming',
    short: 'Gentle baths, haircuts, nail trims and ear cleaning for all breeds.',
    description:
      'Breed-appropriate grooming using pet-safe products — baths, de-shedding, nail clipping, ear and dental care handled with patience.',
    image:
      'https://images.pexels.com/photos/1436139/pexels-photo-1436139.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Cute wet puppy in a bathtub during a gentle grooming bath',
  },
  {
    slug: 'emergency',
    name: 'Emergency & Critical Care',
    short: 'Urgent attention when your pet needs it most — call us right away.',
    description:
      'For accidents, poisoning, heat stress or sudden illness, phone us immediately on +91 99624 15779 so we can prepare before you arrive.',
    image:
      'https://images.pexels.com/photos/6235114/pexels-photo-6235114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Veterinarian checking a German Shepherd dog in a sterile clinic environment',
  },
];

/** Builds a WhatsApp link with a prefilled, URL-encoded message. */
export function whatsappLink(message: string): string {
  return `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const enquiryMessageFor = (service: string) =>
  `Hello ${BUSINESS.name}, I would like to enquire about your ${service} service for my pet. Please share the details.`;

export const generalEnquiryMessage = `Hello ${BUSINESS.name}, I have a question about my pet's health. Could you please help me?`;
