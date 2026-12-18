import { Link } from "react-router-dom";
import {
  ArrowRight, BadgeCheck, BatteryCharging, Bike, Camera, Droplets, Ellipsis,
  HandCoins, PlugZap, ShieldCheck, Smartphone, Speaker, Wrench,
} from "lucide-react";
import Logo from "../components/Logo";
import EmiBanner from "../components/EmiBanner";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";
import EnquirySheet from "../components/EnquirySheet";
import PriceLookup from "../components/PriceLookup";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { useSEO } from "../lib/useSEO";
import { Reviews, RepairProcess } from "./Home";
import "./AdsLanding.css";

function BackGlass() {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <circle cx="9" cy="6" r="1.4" />
      <path d="m19 9-7 5 3 2-6 6m3-8-7-3" />
    </svg>
  );
}

const repairs = [
  [Smartphone, "Display", "screen-replacement"],
  [BatteryCharging, "Battery", "battery-replacement"],
  [PlugZap, "Charging", "charging-port"],
  [BackGlass, "Back glass", "back-glass"],
  [Camera, "Camera", "camera"],
  [Speaker, "Speaker / mic", "speaker-mic-camera"],
  [Droplets, "Water damage", "water-damage"],
  [Ellipsis, "Other"],
];

const benefits = [
  [Bike, "Doorstep service"],
  [Wrench, "Tested parts"],
  [BadgeCheck, "Verified technicians"],
  [ShieldCheck, "Up to 1 year’s warranty"],
];

const standards = [
  ["Watch your phone being repaired", "Our technician brings the tools to your home or office. Your phone stays in sight during the repair."],
  ["Choose your part and price", "We’ll explain the options available for your model, including OEM and compatible parts. You approve the price before we begin."],
  ["Test your phone before you pay", "Check the repaired feature with your technician. For a screen replacement, you can test the touch response, colours and brightness."],
  ["Know what your warranty covers", "Screen repairs include up to 12 months of warranty. Coverage varies by part, and the exact period is listed on your invoice."],
];

function CheckPrices() {
  return (
    <Dialog>
      <DialogTrigger className="mm-link" data-testid="ads-prices">
        Check prices <ArrowRight size={17} />
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="ads-price-dialog">
        <DialogTitle className="sr-only">Find prices for your device</DialogTitle>
        <PriceLookup />
      </DialogContent>
    </Dialog>
  );
}

export default function AdsLanding() {
  useSEO({
    title: "Doorstep Phone Repair | Check Prices & Book a Visit | MobileMistri",
    description: "Get your phone repaired at home. Compare parts for your model, choose a time and book a verified MobileMistri technician. Pay after repair.",
    canonical: "https://www.mobilemistri.com/landing-page-google-ads",
    image: "https://www.mobilemistri.com/images/doorstep.webp",
  });

  return (
    <>
      <header className="ads-header">
        <div className="mm-container">
          <Logo />
          <Link className="mm-btn-primary" to="/book">Book now</Link>
        </div>
      </header>
      <EmiBanner />
      <main className="ads-page">
        <section className="ads-hero">
          <div className="mm-container">
            <div className="ads-eta"><Bike size={21} /> Doorstep arrival in 60–90 min</div>
            <h1>Phone repair<br />at <span>your doorstep</span></h1>
            <p>Watch a verified technician fix your phone at home. Check the repair before you pay.</p>
            <div className="ads-actions">
              <Link to="/book" className="mm-btn-primary" data-testid="ads-book">Book a repair <ArrowRight size={19} /></Link>
              <CheckPrices />
            </div>
          </div>
          <img fetchPriority="high" src="/images/doorstep.webp"
            srcSet="/images/doorstep-small.webp 850w, /images/doorstep.webp 1672w"
            sizes="(max-width: 760px) 120vw, 68vw"
            alt="A MobileMistri technician repairing a phone in front of a customer at home" />
        </section>

        <ul className="ads-benefits mm-container">
          {benefits.map(([Icon, text]) => <li key={text}><Icon aria-hidden="true" />{text}</li>)}
        </ul>

        <section className="ads-choose mm-container">
          <div>
            <h2>What needs <span>fixing?</span></h2>
            <p>Pick a repair, then choose your phone model.</p>
            <div className="ads-issues">
              {repairs.map(([Icon, label, service]) => (
                <Link key={label} to={service ? "/book?service=" + service : "/book"} data-testid={"ads-issue-" + (service || "other")}>
                  <Icon aria-hidden="true" />{label}
                </Link>
              ))}
            </div>
            <div className="ads-help">
              Not sure what’s wrong?
              <EnquirySheet trigger={<button className="mm-link">Talk to an expert <ArrowRight size={16} /></button>} />
            </div>
          </div>
          <img src="/images/repair-visit.webp" loading="lazy" width="960" height="960"
            alt="A technician arriving at a home, working on the phone and showing the repaired display" />
        </section>

        <section className="ads-standard">
          <div className="mm-container">
            <div className="ads-device">
              <img loading="lazy" src="/images/repair.webp" alt="Display and internal components of a smartphone" />
            </div>
            <div>
              <h2>The <span>MobileMistri</span> standard</h2>
              <Accordion type="single" defaultValue={standards[0][0]} collapsible>
                {standards.map(([title, text]) => (
                  <AccordionItem key={title} value={title}>
                    <AccordionTrigger className="text-left gap-3">{title}</AccordionTrigger>
                    <AccordionContent>{text}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <Link className="mm-link mt-5" to="/warranty-policy">Read warranty terms <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
        <RepairProcess />
        <Reviews />
        <div className="ads-end">
          <div className="mm-container">
            <div><h2>Ready to book a visit?</h2><p><HandCoins size={20} /> ₹0 visit fee on confirmed repairs</p></div>
            <Link to="/book" className="mm-btn-primary">Book a repair <ArrowRight size={18} /></Link>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
