import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../utils/clinic';

export function MobileStickyBar() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-lg bg-[#16A34A] active:bg-[#15803D] text-white text-sm font-semibold whitespace-nowrap transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-lg bg-[#F2F8F9] border border-[#0D7A8A]/25 active:bg-[#E5F2F4] text-[#0D7A8A] text-sm font-semibold whitespace-nowrap transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          Call Now
        </a>
      </div>
    </div>
  );
}
