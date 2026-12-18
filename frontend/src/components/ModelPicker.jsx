import { useState } from "react";
import { Laptop, Search, Smartphone, Tablet, X } from "lucide-react";
import { BRANDS } from "../lib/contentData";
import { devices, models, getSeries, findModels } from "../lib/repairs";
import BrandIcon from "./BrandIcon";

const icons = { phone: Smartphone, ipad: Tablet, macbook: Laptop };
const popularBrands = BRANDS.slice(0, 9);

function ModelPicture({ item }) {
  if (item.device !== "phone") return <img src={`/images/${item.device}.webp`} alt="" />;
  if (item.brand === "apple" && !/^iPhone (18|Air|Duo)/.test(item.model)) {
    const number = item.model.match(/\d+/)?.[0];
    const image = item.model.includes("Pro") ? (number === "14" ? "14-pro-max" : number === "13" ? "13-pro" : "16-pro")
      : ["11", "12", "13", "14", "15"].includes(number) ? number : null;
    return <img src={image ? `/images/iphone-${image}.webp` : "/images/phone.webp"} alt="" />;
  }
  return <BrandIcon slug={item.brand} className="w-8 h-8" />;
}

export default function ModelPicker({ selection, onSelect, initialSearch }) {
  const { device, brand, model, custom } = selection;
  const [query, setQuery] = useState(initialSearch);
  const [series, setSeries] = useState("");
  const [all, setAll] = useState(!!model);
  const [allBrands, setAllBrands] = useState(false);
  const selectedBrand = BRANDS.find(b => b.slug === brand);
  const visibleBrands = allBrands ? BRANDS : popularBrands.includes(selectedBrand)
    ? popularBrands : [...popularBrands.slice(0, -1), selectedBrand];
  const search = query.trim();
  const available = models.filter(item => item.device === device && item.brand === brand);
  const families = [...new Set(available.map(item => getSeries(item.model)))];
  const results = search
    ? findModels(search)
    : available.filter(item => !series || getSeries(item.model) === series);

  function filter(nextDevice, nextBrand, nextSeries = "") {
    setAll(false);
    setQuery("");
    setSeries(nextSeries);
    onSelect({ device: nextDevice, brand: nextBrand, model: "", custom: false });
  }

  return (
    <>
      <div className="mm-search">
        <Search size={20} />
        <input type="search" value={query} placeholder="Search all models, e.g. Vivo V80" aria-label="Search all models"
          onChange={e => { setQuery(e.target.value); setAll(false); onSelect({ ...selection, model: "", custom: false }); }} />
        {query && <button aria-label="Clear search" onClick={() => filter(device, brand)}><X size={19} /></button>}
      </div>
      {device === "ipad" && !search && <p className="mt-3 text-sm text-slate-600">For a quote, search the model number on the back of your iPad, e.g. A2436.</p>}
      {device === "macbook" && !search && <p className="mt-3 text-sm text-slate-600">For a quote, choose your MacBook model. Find it under Apple menu → About This Mac.</p>}
      {!search && <>
        <div className="device-tabs">
          {Object.entries(devices).map(([key, name]) => {
            const Icon = icons[key];
            return <button key={key} aria-pressed={device === key} onClick={() => filter(key, "apple")}><Icon size={22} />{name}</button>;
          })}
        </div>
        {device === "phone" && (
          <div>
            <div className="flex justify-between items-baseline gap-2">
              <h2>Choose brand</h2>
              <button className="mm-link text-sm" aria-expanded={allBrands} aria-controls="brand-options"
                onClick={() => setAllBrands(!allBrands)}>{allBrands ? "Show less" : "View all brands"}</button>
            </div>
            <div id="brand-options" className="brand-grid">
              {visibleBrands.map(b => (
                <button key={b.slug} data-testid={`book-brand-${b.slug}`} className="mm-option"
                  aria-pressed={b.slug === brand} onClick={() => filter("phone", b.slug)}>
                  <span className="brand-icon" data-brand={b.slug}><BrandIcon slug={b.slug} /></span>
                  {b.slug === "apple" ? "Apple" : b.name}
                </button>
              ))}
            </div>
          </div>
        )}
        {families.length > 1 && (
          <div>
            <h2>Select series</h2>
            <div className="pick-row" key={brand}>
              {["", ...families].map(name => (
                <button key={name} className="mm-option" aria-pressed={name === series}
                  onClick={() => filter(device, brand, name)}>{name || "All series"}</button>
              ))}
            </div>
          </div>
        )}
      </>}
      <div>
        <div className="flex justify-between items-baseline gap-2">
          <h2>{search ? "Search results" : "Select model"}</h2>
          {results.length > 12 && <button className="mm-link text-sm" onClick={() => setAll(!all)}>{all ? "Show less" : `View all (${results.length})`}</button>}
        </div>
        {!results.length && <p>No matching models. Try another search or enter your model below.</p>}
        <div className="model-grid">
          {(all ? results : results.slice(0, 12)).map(item => (
            <button key={item.model} data-testid={`book-model-${item.model}`} className="mm-option"
              aria-pressed={!custom && model === item.model} onClick={() => onSelect(item)}>
              <ModelPicture item={item} />{item.model}
            </button>
          ))}
        </div>
        <button className="mm-link mt-5" onClick={() => onSelect({ device, brand: device === "phone" && search ? "other" : brand, model: query, custom: true })}>
          Can't find your model?
        </button>
        {custom && (
          <label className="mm-field mt-3">Brand and model
            <input autoFocus data-testid="book-custom-model" maxLength={80} value={model} onChange={e => onSelect({ ...selection, model: e.target.value })} placeholder="Enter the device name" />
          </label>
        )}
      </div>
    </>
  );
}
