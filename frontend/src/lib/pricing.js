import { SERVICES, SERVICE_ISSUES } from "./contentData";
import rates from "./partRates.json";

// The snapshot contains individual listed selling prices in whole INR.
// All parts get the standard 10% offer; OEM parts get an additional 8% off.
const discountedPaise = (rupees, partName = "") => partName.startsWith("OEM")
  ? Math.round(rupees * 90 * 92 / 100)
  : rupees * 90;
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
export const formatPrice = paise => currency.format(paise / 100);
export const pricedModels = Object.keys(rates);

const issueSlugs = new Map([
  ...SERVICES.map(s => [s.name, s.slug]),
  ...Object.entries(SERVICE_ISSUES).map(([slug, issue]) => [issue, slug]),
  [SERVICE_ISSUES["speaker-mic-camera"], "audio"],
]);

function partsFor(service) {
  const key = issueSlugs.get(service) || service;
  return key === "speaker-mic-camera" ? ["audio", "camera"] : [key];
}

export function partOptions(model, service) {
  if (!Object.hasOwn(rates, model)) return [];
  const parts = rates[model];
  const keys = service ? partsFor(service) : Object.keys(parts);
  const options = keys.flatMap(key => Object.entries(parts[key] || {}).map(([name, reference]) => ({
    name, paise: discountedPaise(reference, name),
  })));
  return service ? options.sort((a, b) => a.paise - b.paise) : options;
}

// Only non-part services retain their own rates. Unpriced parts need a quote.
const serviceRates = new Map(SERVICES.filter(s => s.price_from != null)
  .map(s => [s.slug, s.price_from * 100]));

export function priceFor(model, service, selected) {
  if (!service || /^(iPad|MacBook)\b/i.test(model)) return null;
  const options = partOptions(model, service);
  const part = selected && options.find(option => option.name === selected);
  if (part) return { ...part, from: false };
  if (options.length) return { paise: options[0].paise, from: options[0].paise !== options.at(-1).paise };
  const fee = serviceRates.get(issueSlugs.get(service) || service);
  return fee == null ? null : { paise: fee, from: fee > 0 };
}

export function priceLabel(price) {
  if (!price) return "Get quote";
  if (price.paise === 0) return "Free";
  return (price.from ? "From " : "") + formatPrice(price.paise);
}

export function offerSchema(price) {
  if (!price) return undefined;
  const amount = price.paise / 100;
  return price.from
    ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: amount }
    : { "@type": "Offer", priceCurrency: "INR", price: amount };
}

const minimums = new Map();
for (const model of pricedModels) {
  for (const [key, variants] of Object.entries(rates[model])) {
    minimums.set(key, Math.min(minimums.get(key) ?? Infinity, ...Object.values(variants)));
  }
}

export function startingPrice(service, device = "phone") {
  if (device !== "phone") return null;
  const minimum = Math.min(...partsFor(service).map(key => minimums.get(key) ?? Infinity));
  return Number.isFinite(minimum) ? { paise: discountedPaise(minimum), from: true } : priceFor("", service);
}

export function priceSummary(model, issues, choices = {}) {
  return issues.map(issue => {
    const price = priceFor(model, issue, choices[issue]);
    if (price?.name) return issue + " (" + price.name + " · " + priceLabel(price) + ")";
    return price ? issue + " (" + priceLabel(price) + ")" : issue + " (quote needed)";
  }).join(", ");
}
