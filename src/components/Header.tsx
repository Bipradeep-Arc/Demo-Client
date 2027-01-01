import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../utils/clinic';

export function Header() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#0F2933] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A8A] rounded-sm"
        >
          {CLINIC_INFO.shortName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A636D]"
        >
          <a
            href="#timings"
            className="hover:text-[#0D7A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A8A] rounded-sm"
          >
            Timings
          </a>
          <a
            href="#services"
            className="hover:text-[#0D7A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A8A] rounded-sm"
          >
            Services
          </a>
          <a
            href="#doctor"
            className="hover:text-[#0D7A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A8A] rounded-sm"
          >
            Doctor
          </a>
          <a
            href="#reviews"
            className="hover:text-[#0D7A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A8A] rounded-sm"
          >
            Reviews
          </a>
          <a
            href="#location"
            className="hover:text-[#0D7A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A8A] rounded-sm"
          >
            Location
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={CLINIC_INFO.phoneHref}
            className="md:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-[#0D7A8A]/25 text-sm font-semibold text-[#0D7A8A] hover:bg-[#F2F8F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A8A]"
            aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
