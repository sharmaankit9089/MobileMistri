import { BadgeCheck, GraduationCap, UserCheck } from "lucide-react";
import "./VisitPosters.css";

export default function VisitPosters() {
  return (
    <aside className="visit-posters" aria-label="Doorstep visit benefits">
      <div className="visit-offer">
        <div className="visit-offer-inner">
          <div>
            <strong>Certified technician at your doorstep</strong>
            <p>Choose a time that works for you. Pay after repair.</p>
          </div>
          <div className="visit-fee">
            <b>₹0</b>
            <span>visit fee on<br />confirmed repairs</span>
          </div>
        </div>
      </div>
      <ul className="visit-highlights" aria-label="Repair benefits" tabIndex={0}>
        <li className="visit-experts">
          <img src="/images/doorstep-small.webp" alt="" />
          <div>
            <strong>Verified technicians</strong>
            <div className="visit-tags">
              <span><UserCheck /> Background checked</span>
              <span><GraduationCap /> Trained</span>
            </div>
          </div>
        </li>
        <li className="visit-parts">
          <img src="/images/repair.webp" alt="" />
          <div>
            <strong>Quality parts <BadgeCheck /></strong>
            <p>Check the part and price<br />before we start.</p>
          </div>
        </li>
        <li className="visit-warranty">
          <div>
            <p>We’ve got you covered</p>
            <strong>Up to 12 months<br />of repair warranty</strong>
          </div>
          <svg viewBox="0 0 86 100" aria-hidden="true">
            <defs>
              <linearGradient id="gold-edge" x2="1" y2="1">
                <stop stopColor="#fff9c4" /><stop offset=".35" stopColor="#ffda63" />
                <stop offset=".65" stopColor="#aa5b0e" /><stop offset="1" stopColor="#ffe887" />
              </linearGradient>
              <linearGradient id="gold-face" x2="1" y2=".45">
                <stop stopColor="#fff1b4" /><stop offset=".46" stopColor="#ffcc4d" />
                <stop offset="1" stopColor="#be6c13" />
              </linearGradient>
            </defs>
            <path fill="url(#gold-edge)" stroke="#fff1a0" strokeWidth="2" d="M43 3Q24 14 5 15V43Q5 76 43 97Q81 76 81 43V15Q62 14 43 3Z" />
            <path fill="url(#gold-face)" stroke="#bf7417" strokeWidth="2" d="M43 11Q26 20 12 21V43Q12 70 43 88Q74 70 74 43V21Q60 20 43 11Z" />
            <path fill="none" stroke="white" strokeWidth="8" strokeLinejoin="round" d="m26 47 12 13 23-27" />
          </svg>
        </li>
      </ul>
    </aside>
  );
}
