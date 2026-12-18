import { Fragment, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CircleCheck, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";
import { useContent } from "../lib/content";
import { useSEO } from "../lib/useSEO";
import PartPrices from "../components/PartPrices";
import { priceFor, priceLabel, priceSummary } from "../lib/pricing";
import { devices, issuesFor, models } from "../lib/repairs";
import { BRANDS, SERVICE_ISSUES } from "../lib/contentData";
import { whatsapp, PHONE, PHONE_LABEL } from "../lib/guest";
import { lookupCityByPin } from "../lib/pincode";
import { visitOptions } from "../lib/visit";
import ModelPicker from "../components/ModelPicker";
import VisitPosters from "../components/VisitPosters";
import "./Book.css";

const steps = ["Device", "Issue", "Visit"];

function Visit({ details, update }) {
  const { city } = useContent();
  const detected = lookupCityByPin(details.pincode);
  const dates = visitOptions();
  const current = dates.find(d => d.date === details.date);
  return (
    <>
      <h2>Choose a date</h2>
      <div className="pick-row">
        {dates.map(({ date, label, day }) => (
          <button key={date} className="mm-option flex-col" aria-pressed={date === details.date}
            onClick={() => update({ date, slot: "" })}>
            <small>{label}</small>{day}
          </button>
        ))}
      </div>
      <h2>Preferred time <small>IST</small></h2>
      <div className="pick-row" data-testid="book-slot">
        {current?.slots.map(slot => (
          <button key={slot} className="mm-option" aria-pressed={slot === details.slot} onClick={() => update({ slot })}>{slot}</button>
        ))}
        {!current && <p>Select another date to view available times.</p>}
      </div>
      <h2>Your details</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="mm-field">Full name
          <input data-testid="book-name" autoComplete="name" value={details.name} placeholder="Your name" maxLength={70} onChange={e => update({ name: e.target.value })} />
        </label>
        <label className="mm-field">Mobile number
          <input data-testid="book-phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={details.phone} placeholder="10-digit mobile number" onChange={e => update({ phone: e.target.value.replace(/\D/g, "") })} />
          {details.phone.length === 10 && !/^[6-9]/.test(details.phone) && <span className="text-red-700">Enter a valid Indian mobile number.</span>}
        </label>
        <label className="mm-field">PIN code
          <input data-testid="book-pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={details.pincode} onChange={e => update({ pincode: e.target.value.replace(/\D/g, "") })} placeholder="6-digit PIN code" />
        </label>
        <div className="flex items-center gap-2 text-sm mt-2" aria-live="polite">
          <MapPin className="text-primary shrink-0" size={18} />
          {details.pincode.length !== 6 ? city?.name || "Enter your PIN to check coverage." :
            detected ? <span data-testid="pin-success">Service area · <b>{detected}</b></span> :
              <span data-testid="pin-unserved">Outside our listed areas. Ask us about availability on WhatsApp.</span>}
        </div>
      </div>
    </>
  );
}

function RequestSummary({ request }) {
  return (
    <section className="request-summary">
      <CircleCheck className="text-primary mx-auto" size={48} />
      <h1>Your repair request is ready</h1>
      <p>Send the prepared message on WhatsApp. Our team will confirm availability, price and your visit time there.</p>
      <div className="booking-note">
        <strong>{request.model} · {request.issues}</strong>
        {request.notes && <span>{request.notes}</span>}
        <span>{request.date} · {request.slot}</span>
        <span>{request.name} · {request.phone} · PIN {request.pincode}</span>
      </div>
      <a href={whatsapp(request.text)} target="_blank" rel="noreferrer" className="mm-btn-primary"
        data-testid="book-submit-btn">
        <FaWhatsapp size={20} /> Continue to WhatsApp
      </a>
      <p>Or call <a className="mm-link" href={`tel:${PHONE}`}>{PHONE_LABEL}</a></p>
    </section>
  );
}

function RepairForm() {
  const [params] = useSearchParams();
  const { city } = useContent();
  const modelParam = params.get("model");
  const initial = modelParam && models.find(item => item.model === modelParam);
  const device = initial?.device || (Object.hasOwn(devices, params.get("device")) ? params.get("device") : "phone");
  const brand = device === "phone" ? BRANDS.find(b => b.slug === params.get("brand"))?.slug : null;
  const preset = SERVICE_ISSUES[params.get("service")];
  const [choice, setChoice] = useState(initial || { device, brand: brand || "apple", model: "" });
  const [parts, setParts] = useState({});
  const [issues, setIssues] = useState(() => issuesFor(device, initial?.model).includes(preset) ? [preset] : []);
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState(initial ? 1 : 0);
  const [request, setRequest] = useState(null);
  const [details, setDetails] = useState(() => ({ date: visitOptions()[0].date, slot: "", name: "", phone: "", pincode: "" }));
  const update = fields => setDetails(old => ({ ...old, ...fields }));
  const model = choice.model.trim();
  const priceModel = choice.custom ? devices[choice.device] : model;
  const selected = priceSummary(priceModel, issues, parts);
  const valid = [
    !!model,
    !!selected && (!issues.includes("Something else") || !!notes.trim()),
    !!details.name.trim() && /^[6-9]\d{9}$/.test(details.phone) && /^[1-9]\d{5}$/.test(details.pincode) && !!details.slot,
  ][step];

  function move(next) {
    setStep(next);
    window.scrollTo(0, 0);
  }

  function selectDevice(item) {
    if (item.device !== choice.device) {
      setIssues([]);
      setNotes("");
    } else if (item.model || item.custom) {
      const allowed = issuesFor(item.device, item.custom ? "" : item.model);
      setIssues(old => old.filter(issue => allowed.includes(issue)));
    }
    setParts({});
    setChoice(item);
  }

  function toggleIssue(issue) {
    setIssues(old => old.includes(issue) ? old.filter(i => i !== issue) : [...old, issue]);
    setParts(old => ({ ...old, [issue]: "" }));
  }

  function review() {
    if (!visitOptions().some(d => d.date === details.date && d.slots.includes(details.slot))) {
      toast.error("That time has passed. Please choose a new slot.");
      update({ date: visitOptions()[0].date, slot: "" });
      return;
    }
    const area = lookupCityByPin(details.pincode);
    const text = [
      "Hi MobileMistri, please confirm my doorstep repair request.",
      `Name: ${details.name.trim()}`, `Mobile: ${details.phone}`,
      `Device: ${devices[choice.device]} · ${model}`,
      `Issue: ${selected}`, notes.trim(),
      `PIN: ${details.pincode} (${area || "please check coverage"})`,
      `Preferred visit: ${details.date} · ${details.slot} IST`,
    ].filter(Boolean).join("\n");
    setRequest({ ...details, text, model, issues: selected, notes: notes.trim() });
    window.scrollTo(0, 0);
  }

  if (request) return (
    <div className="booking mm-container">
      <RequestSummary request={request} />
      <button className="mm-link mx-auto mt-6" style={{ display: "flex" }} onClick={() => setRequest(null)}>Edit request</button>
    </div>
  );

  return (
    <>
      {step === 2 && <VisitPosters />}
      <div className={`booking mm-container booking-panel ${step ? "compact" : ""}`}>
        {step > 0 && (
          <button type="button" className="booking-back" data-testid="book-back-btn" onClick={() => move(step - 1)}>
            <ArrowLeft size={18} aria-hidden="true" /> Back
          </button>
        )}
        <div className="booking-heading">
          <h1>{["Book a repair", "What’s wrong?", "Schedule a visit"][step]}</h1>
          <ol>{steps.map((s, index) => (
            <li key={s} aria-current={step === index ? "step" : undefined} className={index <= step ? "reached" : ""}>
              <span>{step > index ? <Check size={15} /> : index + 1}</span>{s}
            </li>
          ))}</ol>
        </div>
        {step === 0 && <ModelPicker selection={choice} initialSearch={params.get("q") || ""} onSelect={selectDevice} />}
        {step === 1 && (
          <div className="booking-note">
            <strong>{model}</strong>
            <span>Choose one or more issues.</span>
          </div>
        )}
        {step === 2 && (
          <section className="visit-repair" aria-label="Selected repair">
            <Wrench size={40} aria-hidden="true" />
            <div>
              <strong>{model}</strong>
              <ul>
                {issues.map(issue => {
                  const price = priceFor(priceModel, issue, parts[issue]);
                  return (
                    <li key={issue}>
                      <span>{issue}{price?.name && <b> · {price.name}</b>}</span>
                      <strong>{price ? priceLabel(price) : "Quote pending"}</strong>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}
        {step === 1 && (
          <>
            <div className="issue-options grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-6">
              {issuesFor(choice.device, priceModel).map(issue => (
                <Fragment key={issue}>
                  <button className="mm-option" data-testid={`book-issue-${issue}`} aria-pressed={issues.includes(issue)}
                    onClick={() => toggleIssue(issue)}>
                    <span className="flex-1">{issue}</span>
                    <span className="text-sm text-primary whitespace-nowrap">
                      {priceLabel(priceFor(priceModel, issue, parts[issue]))}
                    </span>
                    {issues.includes(issue) && <Check size={17} />}
                  </button>
                  {issues.includes(issue) && (
                    <PartPrices model={priceModel} service={issue} title={issue} selected={parts[issue]}
                      onPick={name => setParts(old => ({ ...old, [issue]: name }))} />
                  )}
                </Fragment>
              ))}
            </div>
            <p className="text-sm text-slate-600 mb-4">{choice.device === "phone" ? "Prices are per part or service. We’ll confirm your total before starting work." : "We’ll send your repair quote on WhatsApp before confirming the visit."}</p>
            <label className="mm-field">Tell us more {issues.includes("Something else") ? "(required)" : "(optional)"}
              <textarea value={notes} onChange={e => setNotes(e.target.value)} maxLength={400} placeholder="Describe what happens when you use your device." />
            </label>
          </>
        )}
        {step === 2 && <Visit details={details} update={update} />}
        {(step > 0 || model) && (
          <div className={step === 2 ? "booking-controls visit-controls" : "booking-controls"}>
            {step === 0 && <strong>{model}</strong>}
            <button className="mm-btn-primary" disabled={!valid} data-testid="book-next-btn" onClick={() => step < 2 ? move(step + 1) : review()}>
              {["Choose issue", "Choose slot", "Review request"][step]}<ArrowRight size={18} />
            </button>
          </div>
        )}
        <p className="booking-assurance"><ShieldCheck size={17} /> Pay after repair · {city && step !== 2 ? `Service in ${city.name}` : "Up to 12 months’ warranty"}</p>
      </div>
    </>
  );
}

export default function Book() {
  const { search } = useLocation();
  useSEO({
    title: "Book a Doorstep Repair | MobileMistri",
    description: "Search your phone, iPad or MacBook model, choose the repair and request a doorstep visit.",
    canonical: "https://www.mobilemistri.com/book",
  });
  return <RepairForm key={search} />;
}
