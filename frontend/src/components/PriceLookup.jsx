import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BRANDS } from "../lib/contentData";
import { deviceForBrand, models, quoteDevices } from "../lib/repairs";
import { pricedModels } from "../lib/pricing";
import PartPrices from "./PartPrices";
import EnquirySheet from "./EnquirySheet";

const appleDevices = quoteDevices.map(([slug, name]) => ({ slug, name: "Apple " + name }));
const brands = BRANDS.flatMap(b => b.slug === "apple" ? [b, ...appleDevices] : [b]);
const modelNames = brand => models.filter(item => (item.device === "phone" ? item.brand : item.device) === brand)
  .map(item => item.model);

export default function PriceLookup() {
  const [brand, setBrand] = useState("apple");
  const [model, setModel] = useState("iPhone 13");
  const hasPrices = pricedModels.includes(model);
  const quoteOnly = deviceForBrand(brand) !== "phone";

  function changeBrand(event) {
    const next = event.target.value;
    const options = modelNames(next);
    setBrand(next);
    setModel(options.find(name => pricedModels.includes(name)) || options[0]);
  }

  return (
    <section className="price-lookup" aria-labelledby="price-title" data-testid="price-lookup">
      <h2 id="price-title">Check part prices</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_auto] items-end">
        <label className="mm-field">Brand or device
          <select value={brand} onChange={changeBrand} data-testid="price-brand">
            {brands.map(b => <option value={b.slug} key={b.slug}>{b.name}</option>)}
          </select>
        </label>
        <label className="mm-field">Model
          <select value={model} onChange={e => setModel(e.target.value)} data-testid="price-model">
            {modelNames(brand).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        {quoteOnly ? (
          <EnquirySheet key={model} defaultValues={{ brand, model }} trigger={
            <button className="mm-btn-primary min-h-12" data-testid="price-quote">Get quote <ArrowRight size={17} /></button>
          } />
        ) : (
          <Link to={"/book?model=" + encodeURIComponent(model)} className="mm-btn-primary min-h-12" data-testid="price-book">
            {hasPrices ? "Book repair" : "Get quote"} <ArrowRight size={17} />
          </Link>
        )}
      </div>
      {brand === "ipad" && <p>Match the A-number on the back of your iPad to identify the model.</p>}
      <div aria-live="polite">
        {hasPrices ? <PartPrices model={model} title={model} /> :
          <p>We’ll confirm part prices for your {model} on request.</p>}
      </div>
      {hasPrices && <p>Prices are per part. We’ll confirm availability and any service charges before repair.</p>}
    </section>
  );
}
