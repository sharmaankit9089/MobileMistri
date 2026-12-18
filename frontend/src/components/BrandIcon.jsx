import { SiApple, SiSamsung, SiOneplus, SiXiaomi, SiMotorola, SiVivo, SiOppo, SiAsus, SiHonor, SiNokia } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";
import { Circle, Smartphone } from "lucide-react";

const MAP = {
  apple: SiApple,
  samsung: SiSamsung,
  oneplus: SiOneplus,
  xiaomi: SiXiaomi,
  "google-pixel": FcGoogle,
  nothing: Circle,
  motorola: SiMotorola,
  vivo: SiVivo,
  oppo: SiOppo,
  honor: SiHonor,
  asus: SiAsus,
  nokia: SiNokia,
};

const labels = {
  iqoo: "iQOO", realme: "realme", poco: "POCO", redmi: "Redmi",
  infinix: "Infinix", tecno: "TECNO", lava: "LAVA", hmd: "HMD",
};

export default function BrandIcon({ slug, className = "w-8 h-8" }) {
  if (labels[slug]) {
    return (
      <svg className={className + " brand-wordmark"} aria-hidden="true" viewBox="0 0 72 32">
        <text x="36" y="22" fill="currentColor" textAnchor="middle" fontWeight="750" fontSize="19" letterSpacing="-0.8">{labels[slug]}</text>
      </svg>
    );
  }
  const Icon = MAP[slug] || Smartphone;
  const wordmark = ["samsung", "vivo", "oppo", "honor", "asus", "nokia"].includes(slug);
  return <Icon className={className + (wordmark ? " brand-wordmark" : "")}
    {...(wordmark && { viewBox: "0 7 24 10" })} aria-hidden="true" />;
}
