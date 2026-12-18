import { BRANDS, SERVICE_ISSUES } from "./contentData";
import { partOptions, pricedModels } from "./pricing";

export const devices = { phone: "Phone", ipad: "iPad" };
export const spotlight = [
  { device: "phone", title: "Phone screen replacement", service: "screen-replacement", image: "cracked" },
  { device: "ipad", title: "iPad battery replacement", service: "battery-replacement", image: "ipad" },
  { device: "phone", title: "Screen guard installation", service: "screen-guard", image: "phone" },
];

const ipadModels = [
  ...pricedModels.filter(model => model.startsWith("iPad")),
  "iPad Air A2898 (M2)",
  "iPad Pro 13-inch", "iPad Pro 12.9-inch", "iPad Pro 11-inch", "iPad Pro 10.5-inch",
  "iPad Air 13-inch", "iPad Air 11-inch", "iPad Air 10.9-inch", "iPad mini",
  "iPad 11-inch", "iPad 10th generation", "iPad 9th generation", "iPad 8th generation",
];

export const models = [
  ...BRANDS.flatMap(brand => brand.models
    .map(model => ({ device: "phone", brand: brand.slug, model }))),
  ...ipadModels.map(model => ({ device: "ipad", brand: "apple", model })),
];

const phoneSeries = new Map();
for (const brand of BRANDS) {
  for (const [series, names] of Object.entries(brand.series)) {
    for (const name of names) phoneSeries.set(name, series);
  }
}

export function getSeries(model) {
  return phoneSeries.get(model) || model.match(/^iPad (Air|Pro|mini)/)?.[0] || model.split(" ")[0];
}

const modelSpecific = new Set(["screen-glass", "wireless-charging", "buttons", "sensors", "vibration", "hinge", "sim-slot"]);

export function issuesFor(device, model) {
  const issues = Object.entries(SERVICE_ISSUES)
    .filter(([key]) => {
      const needsMatch = modelSpecific.has(key) || (key === "back-glass" && device === "ipad");
      return !needsMatch || partOptions(model, key).length > 0;
    })
    .map(([, label]) => label);
  issues.push("Won't turn on");
  if (device === "phone") issues.push("Phone hangs / slow");
  return [...issues, "Something else"];
}

const normalise = text => text.toLowerCase().replace(/\+/g, "plus").replace(/[\s()._-]/g, "");

function searchNames({ brand, model }) {
  const names = [model];
  if (brand === "samsung") names.push("Samsung " + model, model.replace(/^Galaxy /, "Samsung "));
  if (brand === "apple") names.push("Apple " + model, model.replace(/^iPhone /, "Apple "));
  if (model === "iPhone Air") names.push("iPhone 17 Air");
  if (brand === "google-pixel") names.push("Google " + model, model.replace(/^Pixel /, "Google "));
  if (brand === "nothing") names.push(model.replace("Nothing Phone", "Nothing"));
  if (brand === "motorola") names.push(model.replace(/^Moto(rola)? /, "Moto "), model.replace(/^Moto /, "Motorola "));
  if (brand === "redmi" || brand === "poco") names.push("Xiaomi " + model);
  if (brand === "xiaomi") names.push(model.replace(/^Xiaomi /, "Mi "));
  if (model.includes(" 44W ")) names.push(model.replace(" 44W ", " "));
  return [...new Set(names.map(normalise))];
}

const searchIndex = models.map(item => ({ item, names: searchNames(item) }));

export function findModels(query) {
  const term = normalise(query);
  if (!term) return [];
  const exact = [];
  const partial = [];
  for (const { item, names } of searchIndex) {
    if (names.includes(term)) exact.push(item);
    else if (names.some(name => name.includes(term))) partial.push(item);
  }
  if (!exact.length && !partial.length && term.length > 2 && term.endsWith("5g")) {
    return findModels(term.slice(0, -2));
  }
  return [...exact, ...partial];
}
