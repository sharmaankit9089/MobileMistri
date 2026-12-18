import { BRANDS, OTHER_MODEL, SERVICE_ISSUES, SERVICES } from "./contentData";
import { slugify } from "./slugify";
import { devices, findModels, getSeries, issuesFor, models, spotlight } from "./repairs";
import { visitOptions } from "./visit";
import { lookupCityByPin } from "./pincode";
import { whatsapp } from "./guest";

test.each(spotlight)("$title has a device and a matching issue", ({ device, service }) => {
  expect(models.some(m => m.device === device)).toBe(true);
  expect(issuesFor(device)).toContain(SERVICE_ISSUES[service]);
});

test("each phone service has a bookable issue", () => {
  for (const service of SERVICES) {
    expect(issuesFor("phone")).toContain(SERVICE_ISSUES[service.slug]);
  }
});

test("the catalogue and booking options cover phones, iPads and MacBooks", () => {
  expect(Object.keys(devices).sort()).toEqual(["ipad", "macbook", "phone"]);
  expect(new Set(models.map(item => item.device))).toEqual(new Set(Object.keys(devices)));
  expect(findModels("MacBook Air M2")[0].device).toBe("macbook");
  expect(findModels("MacBook Pro 14 M4")[0].model).toBe("MacBook Pro 14-inch (M4 series)");
  expect(issuesFor("macbook")).toContain("Keyboard not working");
  expect(issuesFor("macbook")).not.toContain("Back glass broken");
  expect(findModels("A2436")[0].device).toBe("ipad");
});

test("every phone has a unique repair link and can be selected by brand and series", () => {
  const names = models.filter(m => m.device === "phone").map(m => m.model);
  expect(new Set(BRANDS.map(b => b.slug)).size).toBe(BRANDS.length);
  expect(new Set(names.map(slugify)).size).toBe(names.length);
  expect(names).not.toContain(OTHER_MODEL);
  for (const brand of BRANDS) {
    expect(brand.models.length).toBeGreaterThan(0);
    for (const name of brand.models) {
      expect(brand.series[getSeries(name)]).toContain(name);
      expect(findModels(name)[0]).toEqual({ device: "phone", brand: brand.slug, model: name });
    }
  }
});

test.each([
  ["iPhone18ProMax", "apple", "iPhone 18 Pro Max"],
  ["iphone 17 air", "apple", "iPhone Air"],
  ["apple duo", "apple", "iPhone Duo"],
  ["Samsung S26 Plus", "samsung", "Galaxy S26+"],
  ["Samsung S26", "samsung", "Galaxy S26"],
  ["Galaxy Z Fold8 Ultra", "samsung", "Galaxy Z Fold 8 Ultra"],
  ["OnePlus Nord CE6 Lite", "oneplus", "OnePlus Nord CE 6 Lite"],
  ["vivo x500 pro max", "vivo", "Vivo X500 Pro Max"],
  ["oppo reno 16c", "oppo", "OPPO Reno16c 5G"],
  ["iqoo z11 lite 5g", "iqoo", "iQOO Z11 Lite 44W 5G"],
  ["Xiaomi Redmi Note 17 Pro Max", "redmi", "Redmi Note 17 Pro Max 5G"],
  ["Xiaomi POCO X8 Pro Max", "poco", "POCO X8 Pro Max 5G"],
  ["Pixel 11 Pro Fold", "google-pixel", "Pixel 11 Pro Fold"],
  ["nothing 4a pro", "nothing", "Nothing Phone (4a) Pro"],
  ["realme 16 pro+", "realme", "Realme 16 Pro+ 5G"],
  ["moto edge 70 pro plus", "motorola", "Motorola Edge 70 Pro+"],
  ["lava agni 4", "lava", "Lava Agni 4"],
  ["Infinix GT50 Pro", "infinix", "Infinix GT 50 Pro"],
  ["Tecno Pova8", "tecno", "Tecno Pova 8 5G"],
])("search for %s prioritises the correct variant", (query, brand, model) => {
  expect(findModels(query)[0]).toEqual({ device: "phone", brand, model });
});

test.each([
  ["Samsung S24", "Galaxy S24", "Galaxy S24"],
  ["iPhone15pro", "iPhone 15 Pro Max", "iPhone 15"],
  ["ipad air", "iPad Air 11-inch", "iPad Air"],
  ["ipadpro", "iPad Pro 11-inch", "iPad Pro"],
])("search for %s returns a model in the correct series", (term, name, series) => {
  expect(findModels(term).map(m => m.model)).toContain(name);
  expect(getSeries(name)).toBe(series);
});

test("slots exclude elapsed times and roll over at the end of the service day in India", () => {
  const beforeClose = visitOptions(new Date("2026-12-31T13:50:00Z"));
  expect(beforeClose[0].slots).toEqual(["As soon as possible"]);
  const afterClose = visitOptions(new Date("2026-12-31T14:00:00Z"));
  expect(afterClose[0].date).toEqual("2027-01-01");
  expect(afterClose[0].slots).toHaveLength(4);
  const nextDay = visitOptions(new Date("2026-12-31T18:31:00Z"));
  expect(nextDay[0].date).toEqual("2027-01-01");
  expect(nextDay[0].label).toBe("Today");
});

test("PIN lookup handles overlapping service areas", () => {
  expect(lookupCityByPin("201001")).toBe("Ghaziabad");
  expect(lookupCityByPin("201301")).toBe("Noida");
  expect(lookupCityByPin("226010")).toBe("Lucknow");
  expect(lookupCityByPin("000000")).toBeNull();
});

test("WhatsApp messages preserve model names and special characters", () => {
  const message = "Galaxy S24+\nScreen & camera #1";
  const url = new URL(whatsapp(message));
  expect(url.pathname).toBe("/919650061347");
  expect(url.searchParams.get("text")).toBe(message);
});
