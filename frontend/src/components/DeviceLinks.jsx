import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { devices } from "../lib/repairs";

export default function DeviceLinks() {
  return (
    <div className="device-links">
      {Object.entries(devices).map(([slug, name]) => (
        <Link key={slug} data-device={slug} to={`/book?device=${slug}`}>
          <span>{name}<ArrowUpRight size={19} /></span>
          <img loading="lazy" src={`/images/${slug}.webp`} alt="" />
        </Link>
      ))}
    </div>
  );
}
