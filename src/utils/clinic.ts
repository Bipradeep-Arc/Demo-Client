export interface ClinicService {
  id: string;
  name: string;
  priceAmount: number;
  pricePrefix: 'from' | 'fixed';
  priceLabel: string;
  note: string;
  whatsappPrompt: string;
}

export interface PatientReview {
  id: string;
  author: string;
  area: string;
  treatment: string;
  quote: string;
  rating: number;
}

export interface ClinicStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

export const CLINIC_INFO = {
  name: 'Shree Gopal Dental & Care Clinic',
  shortName: 'Shree Gopal Dental',
  tagline: 'Gentle, Affordable Dental Care for Your Family',
  subTagline: 'Honest advice, sterilized instruments, and unhurried treatment near Station Road, Chinsurah.',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappDigits: '919876543210',
  defaultWhatsAppMessage: 'Hi, I want to book a dental appointment.',
  addressLine: '14 Station Road, Opposite SBI ATM',
  cityLine: 'Chinsurah, Hooghly 712101',
  fullAddress: '14 Station Road, Opposite SBI ATM, Chinsurah, Hooghly 712101, West Bengal, India',
  mapSearchQuery: 'Chinsurah Railway Station, Hooghly, West Bengal 712101, India',
  landmark: 'Opposite SBI ATM',
  hoursPrimary: 'Mon–Sat: 10:00 AM – 1:30 PM & 5:00 PM – 9:00 PM',
  morningHours: '10:00 AM – 1:30 PM',
  eveningHours: '5:00 PM – 9:00 PM',
  closedDay: 'Sunday: Closed',
  doctor: {
    name: 'Dr. Subhashis Roy',
    qualification: 'BDS',
    experience: '11 years experience',
    bio: 'With over 11 years of family dental practice in Chinsurah, Dr. Subhashis Roy is known for listening patiently and explaining every treatment clearly before starting. Our clinic uses strict autoclave sterilization for every instrument and focuses on gentle, painless care for both adults and children.',
    highlights: [
      {
        title: 'Strict sterilization',
        text: 'Every instrument is sealed and autoclave-sterilized before each visit.',
      },
      {
        title: 'Painless focus',
        text: 'Gentle numbing and calm step-by-step care for anxious patients and kids.',
      },
      {
        title: 'Clear, fair fees',
        text: 'We share exact treatment costs upfront before any procedure begins.',
      },
    ],
  },
} as const;

export function formatRupee(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'cleaning',
    name: 'Tooth Cleaning & Polishing',
    priceAmount: 600,
    pricePrefix: 'from',
    priceLabel: `From ${formatRupee(600)}`,
    note: 'Gentle scaling to remove plaque, stains, and keep gums healthy.',
    whatsappPrompt: 'Hi, I would like to book Tooth Cleaning & Polishing at Shree Gopal Dental Clinic.',
  },
  {
    id: 'filling',
    name: 'Cavity Filling',
    priceAmount: 800,
    pricePrefix: 'from',
    priceLabel: `From ${formatRupee(800)}`,
    note: 'Natural tooth-colored fillings to stop decay and sensitivity early.',
    whatsappPrompt: 'Hi, I would like to enquire about a Cavity Filling at Shree Gopal Dental Clinic.',
  },
  {
    id: 'rct',
    name: 'Root Canal Treatment',
    priceAmount: 3000,
    pricePrefix: 'from',
    priceLabel: `From ${formatRupee(3000)}`,
    note: 'Comfortable single- or multi-visit care to save infected teeth.',
    whatsappPrompt: 'Hi, I would like to book a Root Canal consultation at Shree Gopal Dental Clinic.',
  },
  {
    id: 'braces',
    name: 'Braces & Aligners',
    priceAmount: 300,
    pricePrefix: 'fixed',
    priceLabel: `Consultation ${formatRupee(300)}`,
    note: 'Assessment and plan for metal braces, ceramic braces, or clear aligners.',
    whatsappPrompt: 'Hi, I would like to book a Braces & Aligners consultation at Shree Gopal Dental Clinic.',
  },
  {
    id: 'kids',
    name: 'Kids Dental Checkup',
    priceAmount: 300,
    pricePrefix: 'fixed',
    priceLabel: formatRupee(300),
    note: 'Friendly checkup, cavity prevention, and gentle guidance for children.',
    whatsappPrompt: 'Hi, I would like to book a Kids Dental Checkup at Shree Gopal Dental Clinic.',
  },
  {
    id: 'extraction',
    name: 'Tooth Extraction',
    priceAmount: 500,
    pricePrefix: 'from',
    priceLabel: `From ${formatRupee(500)}`,
    note: 'Safe, painless removal with proper local numbness and aftercare advice.',
    whatsappPrompt: 'Hi, I would like to enquire about Tooth Extraction at Shree Gopal Dental Clinic.',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    author: 'Debolina Mukherjee',
    area: 'Station Road, Chinsurah',
    treatment: 'Root Canal Treatment',
    quote:
      'The clinic is very clean and tidy. Dr. Roy explained my tooth problem calmly and finished the root canal without pain. I hardly had to wait 10 minutes before going in.',
    rating: 5,
  },
  {
    id: 'rev-2',
    author: 'Tapas Mondal',
    area: 'Khadina More, Chinsurah',
    treatment: 'Tooth Cleaning & Filling',
    quote:
      'Very polite doctor and honest fees. Everything is properly sterilized and wrapped neatly. It feels comfortable bringing both my parents and my son here.',
    rating: 5,
  },
  {
    id: 'rev-3',
    author: 'Rina Chatterjee',
    area: 'Taldanga, Hooghly',
    treatment: 'Kids Dental Checkup',
    quote:
      'My daughter was scared of dentists, but Dr. Roy was so gentle and patient with her. Short waiting time, easy to find right opposite the SBI ATM, and very clean inside.',
    rating: 5,
  },
];

export function buildWhatsAppUrl(message: string = CLINIC_INFO.defaultWhatsAppMessage): string {
  const cleanMessage = message.trim() || CLINIC_INFO.defaultWhatsAppMessage;
  return `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildDirectionsUrl(address: string = CLINIC_INFO.fullAddress): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/**
 * Computes whether the clinic is currently open using Asia/Kolkata (IST, UTC+05:30).
 * Schedule: Mon–Sat 10:00–13:30 and 17:00–21:00. Sunday closed.
 */
export function getClinicStatus(now: Date = new Date()): ClinicStatus {
  // Convert timestamp to IST (UTC + 330 minutes) reliably across any device timezone
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const istDate = new Date(utcMs + 330 * 60_000);
  const day = istDate.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();

  const morningStart = 10 * 60; // 10:00 AM
  const morningEnd = 13 * 60 + 30; // 1:30 PM
  const eveningStart = 17 * 60; // 5:00 PM
  const eveningEnd = 21 * 60; // 9:00 PM

  if (day === 0) {
    return {
      isOpen: false,
      label: 'Closed today',
      detail: 'Opens Monday at 10:00 AM',
    };
  }

  if (minutes >= morningStart && minutes < morningEnd) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: 'Morning session until 1:30 PM',
    };
  }

  if (minutes >= eveningStart && minutes < eveningEnd) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: 'Evening session until 9:00 PM',
    };
  }

  if (minutes < morningStart) {
    return {
      isOpen: false,
      label: 'Closed right now',
      detail: 'Opens today at 10:00 AM',
    };
  }

  if (minutes >= morningEnd && minutes < eveningStart) {
    return {
      isOpen: false,
      label: 'Afternoon break',
      detail: 'Reopens today at 5:00 PM',
    };
  }

  if (day === 6) {
    return {
      isOpen: false,
      label: 'Closed for the day',
      detail: 'Opens Monday at 10:00 AM',
    };
  }

  return {
    isOpen: false,
    label: 'Closed for the day',
    detail: 'Opens tomorrow at 10:00 AM',
  };
}
