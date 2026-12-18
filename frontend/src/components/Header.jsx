import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Check, ChevronDown, ChevronRight, MapPin, Menu, PhoneCall, Search, Zap } from "lucide-react";
import Logo from "./Logo";
import EnquirySheet from "./EnquirySheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "./ui/sheet";
import { useContent } from "../lib/content";
import { lookupCityByPin } from "../lib/pincode";
import { FaWhatsapp } from "react-icons/fa";
import { PHONE, PHONE_LABEL, whatsapp } from "../lib/guest";

const nav = [["/", "Home"], ["/book", "Book Repair"], ["/services", "Services"], ["/contact-us", "Contact Us"]];
const more = [
  ["Repairs", [...nav.slice(0, 2), ["/services", "All services"], ["/cities", "Service areas"]]],
  ["Support", [["/faq", "FAQs"], ["/contact-us", "Contact us"]]],
  ["Company", [["/about", "About us"], ["/blogs", "Repair guides"], ["/terms", "Terms & warranty"], ["/privacy", "Privacy policy"]]],
];

function CityChooser() {
  const { city, chooseCity, content } = useContent();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase().replace("gurugram", "gurgaon").replace("bengaluru", "bangalore");
  const matches = content.cities.filter(c => c.name.toLowerCase().includes(term) || c.name === lookupCityByPin(term));
  return (
    <Dialog open={open} onOpenChange={value => { setOpen(value); setSearch(""); }}>
      <DialogTrigger asChild>
        <button className="location" data-testid="city-picker">
          <strong>60–90 min <Zap size={16} fill="currentColor" /></strong>
          <span><MapPin size={14} />{city?.name || "Select city"}<ChevronDown size={15} /></span>
        </button>
      </DialogTrigger>
      <DialogContent className="mm-modal">
        <DialogTitle>Choose your city</DialogTitle>
        <DialogDescription>Check your area for doorstep service.</DialogDescription>
        <div className="mm-search">
          <Search size={18} />
          <input placeholder="City or 6-digit PIN code" aria-label="Search cities" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {matches.map(c => (
            <button key={c.slug} className="mm-option" aria-pressed={city?.slug === c.slug}
              onClick={() => { chooseCity(c); setOpen(false); }}>
              {c.name}{city?.slug === c.slug && <Check size={16} />}
            </button>
          ))}
        </div>
        {!matches.length && <p>We couldn't match your area. <Link to="/contact-us" className="mm-link" onClick={() => setOpen(false)}>Check with support</Link></p>}
      </DialogContent>
    </Dialog>
  );
}

function MenuDrawer() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="menu-toggle" aria-label="Open menu" data-testid="header-mobile-toggle"><Menu /></button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined} className="w-[90vw] overflow-y-auto" data-testid="mobile-menu">
        <SheetTitle className="text-2xl text-primary">MobileMistri</SheetTitle>
        {more.map(([heading, links]) => (
          <div key={heading} className="mt-6">
            <h3 className="label-kicker mb-1">{heading}</h3>
            {links.map(([to, label]) => (
              <SheetClose key={to} asChild>
                <Link to={to} className="py-2.5 flex items-center justify-between border-b text-sm font-semibold hover:text-primary">
                  {label}<ChevronRight size={15} />
                </Link>
              </SheetClose>
            ))}
          </div>
        ))}
        <a className="flex gap-2 items-center mt-7 font-bold text-primary" href={`tel:${PHONE}`} data-testid="header-call-btn">
          <PhoneCall size={17} />{PHONE_LABEL}
        </a>
        <a href={whatsapp()} className="flex gap-2 items-center mt-4 font-bold text-primary" target="_blank" rel="noreferrer">
          <FaWhatsapp size={19} /> WhatsApp us
        </a>
      </SheetContent>
    </Sheet>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="mm-container flex items-center">
        <Logo />
        <CityChooser />
        <nav aria-label="Main navigation" className="desktop-links">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} data-testid={to === "/book" ? "header-book-link" : `nav-${label.toLowerCase()}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <EnquirySheet trigger={<button className="header-quote" data-testid="header-get-quote-btn">Get quote</button>} />
        <MenuDrawer />
      </div>
    </header>
  );
}
