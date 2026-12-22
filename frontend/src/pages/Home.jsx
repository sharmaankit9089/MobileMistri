import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, ChevronRight, Headset, HandCoins,
  ShieldCheck, Star, CalendarCheck, PackageCheck, Bike, ScanLine, Wrench, ClipboardCheck,
} from "lucide-react";
import { useContent } from "../lib/content";
import { useSEO } from "../lib/useSEO";
import { priceLabel, startingPrice } from "../lib/pricing";
import { spotlight } from "../lib/repairs";
import EmiBanner from "../components/EmiBanner";
import BrandIcon from "../components/BrandIcon";
import DeviceLinks from "../components/DeviceLinks";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { GuideCards } from "./Guides";
import "./Home.css";

const promises = [
  [ShieldCheck, "Up to 12 months’ warranty"],
  [BadgeCheck, "Verified technicians"],
  [PackageCheck, "Quality-checked parts"],
  [HandCoins, "Pay after repair"],
];
const steps = [
  [CalendarCheck, "Choose a slot", "Tell us your model, the issue and when you’re free."],
  [PackageCheck, "Parts check", "We check availability and share a quote with you."],
  [Bike, "Doorstep visit", "A technician brings the tools and parts to you."],
  [ScanLine, "Diagnosis", "Confirm the fault and price before work starts."],
  [Wrench, "Repair", "Watch the technician work on your device."],
  [ClipboardCheck, "Final checks", "Test the repair together before you pay."],
];

function Hero() {
  return (
    <section className="hero" data-testid="hero-section">
      <div className="mm-container hero-layout">
        <div>
          <p className="hero-rating">
            <span aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill="currentColor" />)}</span>
            4.9/5 customer rating
          </p>
          <h1>Phone kharaab?<br /><span>Mistri bulao.</span></h1>
          <p className="hero-copy">Phone, iPad ya MacBook ki repair, aapke ghar par. Pehle price dekho, phir repair karao.</p>
          <div className="hero-actions">
            <Link to="/book" className="hero-action" data-testid="hero-book-btn">Book a repair <ArrowRight size={20} /></Link>
            <Link to="/services">Check prices <ChevronRight size={18} /></Link>
          </div>
        </div>
        <div className="hero-visit">
          <img fetchPriority="high" src="/images/doorstep.webp" srcSet="/images/doorstep-small.webp 850w, /images/doorstep.webp 1672w" sizes="(max-width: 760px) 120vw, 55vw" alt="MobileMistri technician repairing a phone at a customer's home" />
          <div className="visit-time"><Bike size={30} /><div><strong>60&ndash;90 min</strong>Avg. arrival time</div></div>
        </div>
      </div>
    </section>
  );
}

function RepairShortcut() {
  return (
    <div className="mm-container repair-shortcut">
      <Link to="/book">
        <img src="/images/repair.webp" alt="" />
        <div>
          <p className="shortcut-kicker">Doorstep service</p>
          <h2>Apne time pe repair</h2>
          <span>Slot choose karein <ChevronRight size={16} /></span>
        </div>
      </Link>
    </div>
  );
}

function RepairOptions() {
  const { content } = useContent();
  return (
    <div className="mm-container repair-options">
      <div className="home-title">
        <div><p className="section-kicker">Choose your device</p><h2>Kya repair karwana hai?</h2></div>
        <div className="brand-row">
          {content.brands.filter(b => ["apple", "samsung", "oneplus", "xiaomi", "google-pixel", "motorola"].includes(b.slug)).map(b => (
            <Link key={b.slug} to={`/brand/${b.slug}`} aria-label={b.name} title={b.name}
              data-brand={b.slug} data-testid={`home-brand-card-${b.slug}`}>
              <BrandIcon slug={b.slug} />
            </Link>
          ))}
        </div>
      </div>
      <DeviceLinks />
    </div>
  );
}

function Spotlight() {
  return (
    <section className="mm-container spotlight home-block">
      <div className="home-title">
        <div><p className="section-kicker">Most booked repairs</p><h2>Popular fixes, clear pricing</h2></div>
        <Link to="/services" className="mm-link">Saare prices dekhein <ChevronRight size={17} /></Link>
      </div>
      <div className="home-row">
        {spotlight.map(({ device, title, image, service }) => (
          <Link key={title} to={`/book?device=${device}&service=${service}`} data-testid={`home-service-card-${device}-${service}`}>
            <img loading="lazy" src={`/images/${image}.webp`} alt="" />
            <div>
              <h3>{title}</h3>
              {device === "phone" && <p className="text-sm font-semibold mt-2">{priceLabel(startingPrice(service, device))}</p>}
            </div>
            <span>{device === "phone" ? "Book now" : "Get quote"} <ArrowUpRight size={15} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function RepairPromise() {
  return (
    <section className="promise" data-testid="trust-promises">
      <div className="mm-container">
        <h2>Mistri ka promise</h2>
        {promises.map(([Icon, text]) => (
          <div key={text}><Icon /><span>{text}</span></div>
        ))}
      </div>
    </section>
  );
}

export function RepairProcess() {
  return (
    <section className="process home-block">
      <div className="mm-container">
        <div className="home-title"><div><p className="section-kicker">Simple process</p><h2>Booking se repair tak</h2></div></div>
        <ol>
          {steps.map(([Icon, title, text]) => (
            <li key={title}><Icon /><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  const { content } = useContent();
  const repairTypes = ["iPhone screen repair", "OnePlus battery replacement", "Samsung water damage repair", "Pixel charging port repair"];
  return (
    <section className="mm-container home-block reviews">
      <div className="home-title"><div><p className="section-kicker">Real people, real fixes</p><h2>Customers kya kehte hain?</h2></div></div>
      <div className="home-row">
        {content.testimonials.map((t, i) => (
          <article key={t.name} data-testid={`home-testimonial-${i}`}>
            <div className="review-topline">
              <span className="review-quote">“</span>
              <span className="review-verified"><BadgeCheck size={14} /> Verified booking</span>
            </div>
            <div className="flex gap-1 text-amber-400" aria-label={`${t.rating} stars`}>
              {Array.from({ length: t.rating }, (_, k) => <Star key={k} size={17} fill="currentColor" />)}
            </div>
            <p>“{t.text}”</p>
            <span className="review-service">{repairTypes[i]}</span>
            <div className="review-author">
              <span className="review-avatar" aria-hidden="true">{t.name.split(" ").map(part => part[0]).join("")}</span>
              <span><strong>{t.name}</strong><small>{t.city} · 2 weeks ago</small></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HomeHelp() {
  const { content } = useContent();
  return (
    <section className="mm-container home-block">
      <Link className="home-contact" to="/contact-us">
        <Headset size={28} /><h3>Need help choosing?</h3>
        <span>Contact support <ArrowRight size={17} /></span>
      </Link>
        <div className="home-title mt-12"><div><p className="section-kicker">Helpful reads</p><h2>Phone care ke smart tips</h2></div></div>
      <GuideCards />
      <div className="home-faq">
        <div>
          <h2>Aapke sawaal, hamare jawaab</h2>
          <Link to="/blogs" className="mm-link mt-4">Repair guides padhein <ArrowRight size={17} /></Link>
        </div>
        <Accordion type="single" collapsible>
          {content.faq.map(({ q, a }, i) => (
            <AccordionItem key={q} value={String(i)}>
              <AccordionTrigger className="text-left font-semibold text-base gap-4">{q}</AccordionTrigger>
              <AccordionContent className="text-base text-slate-600">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default function Home() {
  const { content } = useContent();
  useSEO({
    title: "MobileMistri | Doorstep Mobile Repair in 11 Indian Cities",
    description: "Book doorstep phone, iPad or MacBook repair with MobileMistri. Choose your device, repair and preferred visit time.",
    canonical: "https://www.mobilemistri.com/",
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness", "@id": "https://www.mobilemistri.com/#localbusiness",
        name: "MobileMistri", image: "https://www.mobilemistri.com/images/doorstep.webp",
        url: "https://www.mobilemistri.com/", telephone: "+919650061347", priceRange: "₹₹",
        areaServed: content.cities.map(c => c.name), openingHours: "Mo-Su 09:00-21:00",
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: "Mobile Repair Services",
          itemListElement: content.services.map(s => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <div className="mm-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero />
      <RepairPromise />
      <RepairOptions />
      <EmiBanner />
      <RepairShortcut />
      <Spotlight />
      <RepairProcess />
      <Reviews />
      <HomeHelp />
    </div>
  );
}
