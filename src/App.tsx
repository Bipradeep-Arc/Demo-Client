/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Header } from './components/Header';
import { ClinicImage } from './components/ClinicImage';
import { ClinicMap } from './components/ClinicMap';
import { MobileStickyBar } from './components/MobileStickyBar';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  PATIENT_REVIEWS,
  buildDirectionsUrl,
  buildWhatsAppUrl,
  getClinicStatus,
} from './utils/clinic';

const HERO_IMAGE = '/src/assets/images/hero_empty_clinic_room_1798817929615.jpg';
const DOCTOR_IMAGE = '/src/assets/images/doctor_subhashis_roy_1798816244900.jpg';
const STERILE_IMAGE = '/src/assets/images/sterilized_care_room_1798816245975.jpg';

export default function App() {
  const [mapsQuotaReached, setMapsQuotaReached] = useState(false);
  const [clinicStatus, setClinicStatus] = useState(() => getClinicStatus());

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClinicStatus(getClinicStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const defaultWhatsAppUrl = buildWhatsAppUrl();
  const directionsUrl = buildDirectionsUrl();

  return (
    <div id="top" className="min-h-screen bg-white text-[#0F2933] pb-16 md:pb-0">
      {mapsQuotaReached && (
        <div
          role="alert"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#F2F8F9] to-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#0D7A8A] mb-3">
                  Station Road, Chinsurah
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  Hooghly 712101
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-[#0F2933] leading-[1.12] [text-wrap:balance]"
                  style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.35rem)' }}
                >
                  {CLINIC_INFO.name}
                </h1>

                <p className="mt-4 text-lg sm:text-xl font-medium text-[#0D7A8A] leading-snug">
                  {CLINIC_INFO.tagline}
                </p>

                <p className="mt-3 text-base text-[#4A636D] leading-relaxed max-w-xl">
                  {CLINIC_INFO.subTagline}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                  <a
                    href={defaultWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    Book on WhatsApp
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-xl bg-white hover:bg-[#F2F8F9] border border-[#0D7A8A]/30 text-[#0F2933] text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A8A]"
                  >
                    <Phone className="w-5 h-5 text-[#0D7A8A] shrink-0" aria-hidden="true" />
                    Call Now
                  </a>
                </div>

                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#4A636D] tabular-nums">
                  <span className="whitespace-nowrap font-medium text-[#0F2933]">
                    {clinicStatus.label}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>{clinicStatus.detail}</span>
                  <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                    ·
                  </span>
                  <span className="whitespace-nowrap">{CLINIC_INFO.phoneDisplay}</span>
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200/80 bg-[#E5F2F4]">
                  <ClinicImage
                    src={HERO_IMAGE}
                    alt="Clean and sunlit dental treatment room at Shree Gopal Dental and Care Clinic with a modern examination chair and soft teal accents"
                    className="w-full h-full object-cover object-center"
                    eager
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clinic Timings & Address Strip */}
        <section
          id="timings"
          aria-labelledby="timings-heading"
          className="scroll-mt-16 border-y border-slate-200/80 bg-white py-10 sm:py-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="timings-heading" className="sr-only">
              Clinic Timings, Address, and Phone Number
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-slate-200/80">
              <div className="md:pr-8">
                <div className="flex items-center gap-2 text-[#0D7A8A] font-display font-semibold text-sm mb-2.5">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Clinic Timings
                </div>
                <p className="text-base font-semibold text-[#0F2933] tabular-nums">
                  Mon–Sat: {CLINIC_INFO.morningHours}
                </p>
                <p className="text-base font-semibold text-[#0F2933] tabular-nums mt-0.5">
                  Evening: {CLINIC_INFO.eveningHours}
                </p>
                <p className="text-sm text-[#4A636D] mt-1.5">
                  {CLINIC_INFO.closedDay}
                </p>
              </div>

              <div className="md:px-8">
                <div className="flex items-center gap-2 text-[#0D7A8A] font-display font-semibold text-sm mb-2.5">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Clinic Address
                </div>
                <p className="text-base font-semibold text-[#0F2933]">
                  {CLINIC_INFO.addressLine}
                </p>
                <p className="text-base text-[#0F2933] mt-0.5">
                  {CLINIC_INFO.cityLine}
                </p>
                <a
                  href="#location"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#0D7A8A] hover:underline mt-2"
                >
                  View map below
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="md:pl-8">
                <div className="flex items-center gap-2 text-[#0D7A8A] font-display font-semibold text-sm mb-2.5">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Phone &amp; Appointments
                </div>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="block text-xl font-bold text-[#0F2933] hover:text-[#0D7A8A] transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <p className="text-sm text-[#4A636D] mt-1.5">
                  Walk-ins welcome. Book on WhatsApp for minimal waiting time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Starting Fees */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-16 py-14 sm:py-20 bg-[#F8FBFC]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-sm font-medium text-[#0D7A8A] mb-2">
                Treatments &amp; Fees
              </p>
              <h2
                id="services-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2933] [text-wrap:balance]"
              >
                Common Dental Services with Clear Starting Prices
              </h2>
              <p className="mt-3 text-base text-[#4A636D] leading-relaxed">
                Exact fees depend on tooth condition after a quick checkup. We always inform you clearly before starting treatment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CLINIC_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="bg-white rounded-2xl border border-slate-200/85 p-6 flex flex-col justify-between transition-colors hover:border-[#0D7A8A]/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg font-semibold text-[#0F2933] leading-snug">
                        {service.name}
                      </h3>
                    </div>
                    <p className="mt-2 font-display text-xl font-bold text-[#0D7A8A] tabular-nums">
                      {service.priceLabel}
                    </p>
                    <p className="mt-2.5 text-sm text-[#4A636D] leading-relaxed">
                      {service.note}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href={buildWhatsAppUrl(service.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-[#15803D] hover:text-[#166534] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Book or ask on WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About Dr. Subhashis Roy */}
        <section
          id="doctor"
          aria-labelledby="doctor-heading"
          className="scroll-mt-16 py-14 sm:py-20 bg-white"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 grid grid-cols-1 gap-5">
                <div className="aspect-[3/4] max-w-sm lg:max-w-none w-full mx-auto rounded-2xl overflow-hidden border border-slate-200/80 bg-[#E5F2F4]">
                  <ClinicImage
                    src={DOCTOR_IMAGE}
                    alt="Dr. Subhashis Roy, BDS, smiling warmly inside Shree Gopal Dental and Care Clinic"
                    className="w-full h-full object-cover object-top"
                    fallbackLabel="Dr. Subhashis Roy, BDS"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#0D7A8A] mb-2">
                  Meet the Doctor
                </p>
                <h2
                  id="doctor-heading"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2933]"
                >
                  {CLINIC_INFO.doctor.name}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#4A636D]">
                  {CLINIC_INFO.doctor.qualification}
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  {CLINIC_INFO.doctor.experience}
                </p>

                <p className="mt-5 text-base text-[#364F59] leading-relaxed max-w-2xl">
                  {CLINIC_INFO.doctor.bio}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-slate-200/80">
                  {CLINIC_INFO.doctor.highlights.map((item) => (
                    <div key={item.title}>
                      <h3 className="font-display text-sm font-semibold text-[#0F2933] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4A636D] leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F2F8F9] grid grid-cols-1 sm:grid-cols-12 items-stretch">
                  <div className="sm:col-span-5 h-44 sm:h-auto">
                    <ClinicImage
                      src={STERILE_IMAGE}
                      alt="Autoclave-sterilized dental tools sealed in clean pouches on a white countertop"
                      className="w-full h-full object-cover object-center"
                      fallbackLabel="Autoclave Sterilization Area"
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-[#0D7A8A] font-display font-semibold text-sm mb-1.5">
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Safe &amp; Sterilized Care
                    </div>
                    <p className="text-sm text-[#4A636D] leading-relaxed">
                      We follow strict multi-step autoclave sterilization and use sealed disposable gloves, cups, and needles for every patient.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Patient Reviews */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="scroll-mt-16 py-14 sm:py-20 bg-[#F2F8F9]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-[#0D7A8A] mb-2">
                Patient Reviews
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2933]"
              >
                Trusted by Families Across Chinsurah
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PATIENT_REVIEWS.map((review) => (
                <figure
                  key={review.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-amber-500 mb-3.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[15px] text-[#0F2933] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-5 pt-4 border-t border-slate-100">
                    <p className="font-display text-sm font-semibold text-[#0F2933]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#4A636D] mt-0.5">
                      {review.area}
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      {review.treatment}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Map & Visit Section */}
        <section
          id="location"
          aria-labelledby="location-heading"
          className="scroll-mt-16 py-14 sm:py-20 bg-white"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-[#0D7A8A] mb-2">
                    Find the Clinic
                  </p>
                  <h2
                    id="location-heading"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2933]"
                  >
                    Easy to Reach Near Station Road
                  </h2>
                  <p className="mt-3 text-base text-[#4A636D] leading-relaxed">
                    Located right opposite the SBI ATM on Station Road, just a short walk from Chinsurah Railway Station.
                  </p>

                  <dl className="mt-7 space-y-5 text-sm">
                    <div>
                      <dt className="font-display font-semibold text-[#0F2933] mb-1">
                        Address
                      </dt>
                      <dd className="text-[#4A636D] leading-relaxed">
                        {CLINIC_INFO.addressLine}
                        <br />
                        {CLINIC_INFO.cityLine}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display font-semibold text-[#0F2933] mb-1">
                        Hours
                      </dt>
                      <dd className="text-[#4A636D] tabular-nums leading-relaxed">
                        Monday – Saturday: {CLINIC_INFO.morningHours} &amp;{' '}
                        {CLINIC_INFO.eveningHours}
                        <br />
                        {CLINIC_INFO.closedDay}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display font-semibold text-[#0F2933] mb-1">
                        Phone
                      </dt>
                      <dd>
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="text-base font-semibold text-[#0D7A8A] hover:underline tabular-nums"
                        >
                          {CLINIC_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-[#0D7A8A] hover:bg-[#095D6A] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A8A]"
                  >
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Get Directions on Maps
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ClinicMap />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Booking Banner */}
        <section className="py-12 sm:py-16 bg-[#F2F8F9] border-t border-slate-200/80">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2933] [text-wrap:balance]">
              Ready to Book Your Visit?
            </h2>
            <p className="mt-3 text-base text-[#4A636D] leading-relaxed">
              Send us a quick message on WhatsApp to confirm a convenient time slot with Dr. Subhashis Roy. No advance payment needed.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                Book on WhatsApp
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-xl bg-white hover:bg-[#E5F2F4]/60 border border-[#0D7A8A]/25 text-[#0F2933] text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A8A]"
              >
                <Phone className="w-5 h-5 text-[#0D7A8A] shrink-0" aria-hidden="true" />
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200/80 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#4A636D]">
          <p className="font-display font-semibold text-[#0F2933]">
            {CLINIC_INFO.name}
          </p>
          <p className="text-center sm:text-right">
            {CLINIC_INFO.addressLine}, {CLINIC_INFO.cityLine}
          </p>
        </div>
      </footer>

      <MobileStickyBar />
    </div>
  );
}
