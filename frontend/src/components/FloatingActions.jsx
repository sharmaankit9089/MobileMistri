import { MessageCircle, Phone } from "lucide-react";
import { PHONE, PHONE_LABEL, whatsapp } from "../lib/guest";

export default function FloatingActions() {
  return (
    <nav aria-label="Contact MobileMistri" className="contact-bar" data-testid="floating-actions">
      <a className="contact-whatsapp" href={whatsapp()} target="_blank" rel="noopener noreferrer"
        data-testid="floating-whatsapp-btn">
        <MessageCircle aria-hidden="true" strokeWidth={2.4} />
        WhatsApp Us
      </a>
      <a className="contact-call" href={`tel:${PHONE}`} aria-label={`Call MobileMistri at ${PHONE_LABEL}`}
        data-testid="floating-call-btn">
        <Phone aria-hidden="true" strokeWidth={2.4} />
        <span>Call</span> {PHONE_LABEL}
      </a>
    </nav>
  );
}
