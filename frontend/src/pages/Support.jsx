import { Link } from "react-router-dom";
import { ArrowRight, Clock, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useSEO } from "../lib/useSEO";
import { EMAIL, PHONE, PHONE_LABEL, whatsapp } from "../lib/guest";
import EnquirySheet from "../components/EnquirySheet";

const channels = [
  [Phone, "Call us", PHONE_LABEL, `tel:${PHONE}`],
  [FaWhatsapp, "Chat on WhatsApp", "Start a conversation", whatsapp()],
  [Mail, "Send an email", EMAIL, `mailto:${EMAIL}`],
];

export function Contact() {
  useSEO({
    title: "Contact MobileMistri | Customer Support",
    description: "Contact MobileMistri for a repair quote, booking help or warranty question.",
  });

  return (
    <div className="mm-container support-page">
      <h1>How can we help?</h1>
      <p className="mt-4 flex items-center gap-2 text-slate-600"><Clock size={17} /> Every day from 9 AM to 9 PM IST</p>
      <div className="grid gap-4 md:grid-cols-3 my-8">
        {channels.map(([Icon, label, detail, href]) => (
          <a className="mm-card p-6" key={label} href={href}>
            <Icon className="text-primary mb-6" size={28} />
            <h2 className="text-xl">{label}</h2>
            <span className="mm-link mt-1 break-all">{detail}<ArrowRight size={16} /></span>
          </a>
        ))}
      </div>
      <div className="rounded-2xl p-6 sm:p-9 bg-[var(--soft)]">
        <h2 className="text-2xl mb-5">Repair support</h2>
        <EnquirySheet />
      </div>
    </div>
  );
}

export function WarrantyPolicy() {
  useSEO({ title: "Repair Warranty | MobileMistri", description: "Check warranty periods and exclusions for your repair." });
  return (
    <div className="mm-container support-page">
      <div className="max-w-2xl mx-auto grid gap-6">
        <h1>Repair warranty</h1>
        <p>Check your invoice for the coverage period on your replacement part.</p>
        <dl className="grid gap-3">
          {[
            ["Screen", "Up to 12 months for touch or display faults."],
            ["Battery", "6 months for rapid discharge or swelling."],
            ["Other repairs", "3–6 months depending on the part."],
          ].map(([name, description]) => (
            <div key={name} className="rounded-xl p-5 bg-[var(--soft)]">
              <dt className="font-bold">{name}</dt><dd>{description}</dd>
            </div>
          ))}
        </dl>
        <p>Damage from drops, liquids or subsequent third-party repairs voids coverage. Read the <Link className="mm-link" to="/terms">full terms</Link> for details.</p>
      </div>
    </div>
  );
}
