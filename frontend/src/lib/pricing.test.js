import { SERVICE_ISSUES } from "./contentData";
import reference from "./partRates.json";
import { findModels, issuesFor, models } from "./repairs";
import {
  formatPrice, offerSchema, partOptions, priceFor, priceLabel,
  priceSummary, pricedModels, startingPrice,
} from "./pricing";

test("every reference part has a model, a bookable issue and the correct part discount", () => {
  expect(pricedModels.length).toBeGreaterThan(0);
  for (const model of pricedModels) {
    const device = findModels(model)[0];
    expect(device.model).toBe(model);
    const issues = issuesFor(device.device, model);
    const options = partOptions(model);
    expect(new Set(options.map(o => o.name)).size).toBe(options.length);
    for (const [type, variants] of Object.entries(reference[model])) {
      const issue = SERVICE_ISSUES[type === "audio" ? "speaker-mic-camera" : type];
      expect(issues).toContain(issue);
      const prices = Object.fromEntries(partOptions(model, issue).map(p => [p.name, p.paise]));
      for (const [name, rupees] of Object.entries(variants)) {
        expect(Number.isSafeInteger(rupees) && rupees > 0).toBe(true);
        const expected = name.startsWith("OEM")
          ? Math.round(rupees * 90 * 92 / 100)
          : rupees * 100 - rupees * 10;
        expect(prices[name]).toBe(expected);
      }
    }
  }
});

test("display grades, glass and guards are priced independently", () => {
  const screen = "screen-replacement";
  expect(partOptions("iPhone 13", screen)).toEqual([
    { name: "Compatible display", paise: 476910 },
    { name: "OLED display", paise: 845910 },
      { name: "OEM display", paise: 972817 },
  ]);
  expect(priceLabel(priceFor("iPhone 13", screen))).toBe("From ₹4,769.10");
  expect(priceLabel(priceFor("iPhone 13", "screen-glass"))).toBe("₹2,699.10");
  expect(priceLabel(priceFor("iPhone 13", "screen-guard"))).toBe("From ₹269.10");
  expect(offerSchema(priceFor("iPhone 13", screen)).lowPrice).toBe(4769.1);
  expect(priceFor("OnePlus 13", screen).paise).toBe(360000);
  expect(formatPrice(360000)).toBe("₹3,600.00");
});

test("colour-specific rates and selected parts carry through to the request", () => {
  const issue = SERVICE_ISSUES["back-glass"];
  const choices = { [issue]: "Back glass (Purple)" };
  expect(priceLabel(priceFor("iPhone 11", issue, choices[issue]))).toBe("₹2,429.10");
  expect(priceSummary("iPhone 11", [issue])).toContain("From ₹2,339.10");
  expect(priceSummary("iPhone 11", [issue], choices)).toContain("Back glass (Purple) · ₹2,429.10");
  expect(priceSummary("iPhone 13", [issue], choices)).not.toContain("Purple");
  expect(partOptions("iPhone 13", SERVICE_ISSUES["speaker-mic-camera"]).map(p => p.name))
    .toEqual(["Earpiece", "Loudspeaker"]);
  expect(priceFor("iPhone 13", "Camera not working").paise).toBe(94410);
});

test("missing models and unpriced parts have no numeric offer, diagnostics stay free", () => {
  const missing = priceFor("Galaxy S26 Ultra", "screen-replacement");
  expect(priceLabel(missing)).toBe("Get quote");
  expect(offerSchema(missing)).toBeUndefined();
  expect(priceFor("iPad mini", "battery-replacement")).toBeNull();
  expect(priceFor("iPhone 13", "logic-board")).toBeNull();
  expect(priceFor("iPhone 13", "hinge")).toBeNull();
  expect(priceLabel(priceFor("", "diagnostics"))).toBe("Free");
  expect(offerSchema(priceFor("", "diagnostics")).price).toBe(0);
  expect(priceFor("iPhone 13", "water-damage").paise).toBe(199900);

});

test.each(["ipad", "macbook"])("%s repairs always need a quote", device => {
  const catalogue = models.filter(item => item.device === device);
  expect(catalogue.length).toBeGreaterThan(0);
  for (const { model } of catalogue) {
    expect(pricedModels).not.toContain(model);
    expect(partOptions(model)).toEqual([]);
    const issues = issuesFor(device, model);
    expect(issues.every(issue => priceLabel(priceFor(model, issue)) === "Get quote")).toBe(true);
    expect(priceSummary(model, issues)).not.toMatch(/₹|Free/);
  }
  for (const service of Object.keys(SERVICE_ISSUES)) {
    expect(startingPrice(service, device)).toBeNull();
  }
});
