import { Check } from "lucide-react";
import { formatPrice, partOptions } from "../lib/pricing";
import "./PartPrices.css";

export default function PartPrices({ model, service, title = "Part prices", selected, onPick }) {
  const options = partOptions(model, service);
  if (!options.length) return null;
  const canPick = onPick && options.length > 1;

  return (
    <section className="part-prices" data-testid="part-prices">
      <h3>{title}</h3>
      {canPick && <p>Choose a preferred part, or leave it open for the technician.</p>}
      <ul>
        {options.map(({ name, paise }) => {
          const active = selected === name;
          const row = <><span>{name}</span><strong>{formatPrice(paise)}</strong></>;
          return (
            <li key={name}>
              {canPick ? (
                <button type="button" aria-pressed={active} onClick={() => onPick(active ? "" : name)}>
                  {active && <Check size={16} />}{row}
                </button>
              ) : <div>{row}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
