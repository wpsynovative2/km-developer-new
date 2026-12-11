import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { Phone, WhatsApp } from "@/components/icons";
import { telHref, whatsappHref } from "@/lib/contact";

/** Thumb-reach actions on phones, as on the old site. */
export function MobileBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold";
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex overflow-hidden rounded-full bg-olive-deep/95 text-cream shadow-xl backdrop-blur lg:hidden">
      <a href={telHref()} className={item}>
        <Phone className="size-5" />
        Call
      </a>
      <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${item} border-x border-cream/15`}>
        <WhatsApp className="size-5" />
        WhatsApp
      </a>
      <EnquireButton source="Mobile bar" className={`${item} bg-peach text-olive-deep`}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5h16v11H8l-4 4V5Z" />
          <path d="M8 9.5h8M8 12.5h5" />
        </svg>
        Enquire
      </EnquireButton>
    </div>
  );
}
