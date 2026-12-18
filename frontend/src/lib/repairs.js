import { BRANDS, SERVICE_ISSUES } from "./contentData";
import { partOptions } from "./pricing";
import ipadModels from "./ipadModels.json";

export const devices = { phone: "Phone", ipad: "iPad", macbook: "MacBook" };
export const quoteDevices = Object.entries(devices).filter(([key]) => key !== "phone");
export const deviceForBrand = brand => Object.hasOwn(devices, brand) ? brand : "phone";
export const spotlight = [
  { device: "phone", title: "Phone screen replacement", service: "screen-replacement", image: "cracked" },
  { device: "ipad", title: "iPad battery replacement", service: "battery-replacement", image: "ipad" },
  { device: "phone", title: "Screen guard installation", service: "screen-guard", image: "phone" },
];

const macbookModels = [
  "MacBook Air 13-inch", "MacBook Air 15-inch", "MacBook Pro 14-inch", "MacBook Pro 16-inch",
  "MacBook Pro 13-inch", "MacBook Neo", "MacBook Air 11-inch", "MacBook Pro 15-inch",
  "MacBook Pro 17-inch", "MacBook 12-inch",
  ...["M5", "M4", "M3", "M2", "M1"].flatMap(chip => [
    "MacBook Air 13-inch (" + chip + ")",
    ...(["M1", "M2"].includes(chip) ? ["MacBook Pro 13-inch (" + chip + ")"] : []),
    ...(chip === "M1" ? [] : ["MacBook Air 15-inch (" + chip + ")"]),
    "MacBook Pro 14-inch (" + chip + " series)", "MacBook Pro 16-inch (" + chip + " series)",
  ]),
];

export const models = [
  ...BRANDS.flatMap(brand => brand.models
    .map(model => ({ device: "phone", brand: brand.slug, model }))),
  ...macbookModels.map(model => ({ device: "macbook", brand: "apple", model })),
  ...ipadModels.map(model => ({ device: "ipad", brand: "apple", model })),
];

const phoneSeries = new Map();
for (const brand of BRANDS) {
  for (const [series, names] of Object.entries(brand.series)) {
    for (const name of names) phoneSeries.set(name, series);
  }
}

export function getSeries(model) {
  return phoneSeries.get(model) || model.match(/^(?:iPad (?:Air|Pro|mini)|MacBook (?:Air|Pro|Neo))/)?.[0] || model.split(" ")[0];
}

const modelSpecific = new Set(["screen-glass", "wireless-charging", "buttons", "sensors", "vibration", "hinge", "sim-slot"]);

export function issuesFor(device, model) {
  if (device === "macbook") return [
    SERVICE_ISSUES["screen-replacement"], SERVICE_ISSUES["battery-replacement"], SERVICE_ISSUES["charging-port"],
    "Keyboard not working", "Trackpad not working", "Overheating or fan noise", "Hinge damage",
    SERVICE_ISSUES["water-damage"], SERVICE_ISSUES["speaker-mic-camera"], SERVICE_ISSUES.camera,
    "macOS or startup issue", SERVICE_ISSUES["logic-board"], SERVICE_ISSUES.diagnostics, "Won't turn on", "Something else",
  ];
  const issues = Object.entries(SERVICE_ISSUES)
    .filter(([key]) => {
      if (device === "ipad") return !["wireless-charging", "hinge"].includes(key);
      return !modelSpecific.has(key) || partOptions(model, key).length > 0;
    })
    .map(([, label]) => label);
  issues.push("Won't turn on");
  if (device === "phone") issues.push("Phone hangs / slow");
  return [...issues, "Something else"];
}

const normalise = text => text.toLowerCase().replace(/\+/g, "plus").replace(/[\s()._-]/g, "");

function searchNames({ brand, model }) {
  const names = [model];
  if (model.startsWith("MacBook")) {
    const short = model.replace("-inch", "").replace(" series", "");
    names.push(short, short.replace(/ \d+ /, " "), short.replace("MacBook Air", "MBA").replace("MacBook Pro", "MBP"));
  }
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
