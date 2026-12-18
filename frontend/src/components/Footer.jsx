import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { ChevronDown, Mail, MapPin, PhoneCall, Smartphone } from "lucide-react";
import Logo from "./Logo";
import { useContent } from "../lib/content";
import { EMAIL, PHONE, PHONE_LABEL, whatsapp } from "../lib/guest";
import "./Footer.css";

const groups = [
  ["Services", [["/book", "Book a repair"], ["/book?device=ipad", "iPad repair"], ["/book?device=macbook", "MacBook repair"], ["/services", "All services"]]],
  ["Company", [["/about", "About us"], ["/blogs", "Repair guides"], ["/cities", "Service areas"]]],
  ["Support", [["/contact-us", "Contact us"], ["/warranty-policy", "Warranty policy"], ["/faq", "FAQs"]]],
];

function RepairDirectory({ type, items, icon: Icon }) {
  return (
    <details className="footer-directory">
      <summary>
        <Icon size={19} aria-hidden="true" />
        Repair by {type}
        <span>{items.length} {type === "city" ? "cities" : "brands"}</span>
        <ChevronDown className="footer-chevron" size={18} aria-hidden="true" />
      </summary>
      <div className="footer-options">
        {items.map(item => (
          <Link key={item.slug} to={`/${type}/${item.slug}`} data-testid={`footer-${type}-${item.slug}`}>{item.name}</Link>
        ))}
      </div>
    </details>
  );
}

export default function Footer() {
  const { content } = useContent();
  return (
    <footer className="mm-footer">
      <div className="mm-container">
        <div className="footer-links" data-testid="footer-lists">
          <div className="footer-intro">
            <Logo dark />
            <p>Doorstep repairs across {content.cities.length} Indian cities.</p>
            <div className="footer-actions">
              <a href={`tel:${PHONE}`} data-testid="footer-phone"><PhoneCall size={16} aria-hidden="true" />{PHONE_LABEL}</a>
              <a href={whatsapp()} target="_blank" rel="noreferrer"><FaWhatsapp size={18} aria-hidden="true" />WhatsApp</a>
            </div>
            <a className="footer-email" href={`mailto:${EMAIL}`} data-testid="footer-email"><Mail size={16} aria-hidden="true" />{EMAIL}</a>
          </div>
          {groups.map(([name, links]) => (
            <nav key={name} aria-label={name}>
              <h3>{name}</h3>
              {links.map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <RepairDirectory type="city" items={content.cities} icon={MapPin} />
        <RepairDirectory type="brand" items={content.brands.filter(b => b.slug !== "other")} icon={Smartphone} />
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ring N Relax Services Private Limited</span>
          <nav aria-label="Policies and administration">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms &amp; conditions</Link>
            <Link to="/admin/login">Admin login</Link>
          </nav>
          <p data-testid="footer-disclaimer">MobileMistri is an independent repair provider. All trademarks belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
