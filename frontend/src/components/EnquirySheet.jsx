import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsapp } from "../lib/guest";
import { OTHER_MODEL, SERVICE_ISSUES } from "../lib/contentData";
import { devices, deviceForBrand, issuesFor, models, quoteDevices } from "../lib/repairs";
import PartPrices from "./PartPrices";
import { priceFor, priceLabel, priceSummary, partOptions } from "../lib/pricing";
import { useContent } from "../lib/content";

export default function EnquirySheet({ trigger, defaultValues = {} }) {
  const { content, city } = useContent();
  const [open, setOpen] = useState(false);
  const initial = {
    name: "", phone: "", brand: "", model: "", issue: "", part: "", message: "", custom_model: "",
    ...defaultValues, city: defaultValues.city || city?.name || "",
  };
  const [form, setForm] = useState(initial);
  const device = deviceForBrand(form.brand);
  const priceModel = device === "phone" ? form.model : devices[device];
  const selectedBrand = content.brands.find(b => b.slug === form.brand);
  const options = device === "phone" ? selectedBrand?.models || [] :
    models.filter(m => m.device === device).map(m => m.model);
  const issues = issuesFor(device, form.model);
  if (device === "phone" && defaultValues.issue && !issues.includes(defaultValues.issue)) issues.push(defaultValues.issue);

  const update = (k) => (v) => setForm((f) => ({ ...f, [k]: typeof v === "object" ? v.target.value : v }));

  function changeBrand(brand) {
    const type = deviceForBrand(brand);
    const service = content.services.find(s => s.name === form.issue);
    const candidate = service ? SERVICE_ISSUES[service.slug] : form.issue;
    const issue = issuesFor(type).includes(candidate) ? candidate : "";
    setForm({ ...form, brand, issue, part: "", model: "", custom_model: "" });
  }

  function changeModel(model) {
    const keep = form.issue === defaultValues.issue || issuesFor(device, model).includes(form.issue);
    setForm({ ...form, model, issue: keep ? form.issue : "", part: "", custom_model: "" });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Name and phone are required");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      toast.error("Enter a valid 10-digit Indian mobile number");
      return;
    }
    const model = form.model === OTHER_MODEL ? form.custom_model : form.model;
    if (form.model && !model.trim()) {
      toast.error("Enter your device model");
      return;
    }
    const text = [
      "Hi MobileMistri, I'd like a repair quote.",
      form.name.trim(), form.phone, form.city,
      selectedBrand?.name || (form.brand && devices[device]), model,
      form.issue && priceSummary(priceModel, [form.issue], { [form.issue]: form.part }), form.message,
    ].filter(Boolean).join("\n");
    window.open(whatsapp(text), "_blank", "noopener,noreferrer");
  };

  return (
    <Sheet open={open} onOpenChange={(o) => { if (o) setForm(initial); setOpen(o); }}>
      <SheetTrigger asChild>
        {trigger || (
          <button data-testid="open-enquiry-trigger" className="mm-btn-primary text-sm">
            <MessageCircle className="h-4 w-4" /> Get free quote
          </button>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto" data-testid="enquiry-sheet">
        <SheetHeader className="pb-4">
          <div className="label-kicker">Free doorstep quote</div>
          <SheetTitle className="font-display text-2xl" style={{ color: "var(--mm-navy)" }}>
            Tell us what’s broken
          </SheetTitle>
          <SheetDescription>Send your details on WhatsApp for a repair quote or callback.</SheetDescription>
        </SheetHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="enq-name">Your name *</Label>
              <Input id="enq-name" data-testid="enquiry-name-input" value={form.name} onChange={update("name")} placeholder="Rahul Sharma" />
            </div>
            <div>
              <Label htmlFor="enq-phone">Mobile number *</Label>
              <Input id="enq-phone" type="tel" inputMode="numeric" data-testid="enquiry-phone-input" value={form.phone} onChange={update("phone")} placeholder="96500 61347" maxLength={10} />
            </div>
            <div>
              <Label>City</Label>
              <Select value={form.city} onValueChange={update("city")}>
                <SelectTrigger data-testid="enquiry-city-select"><SelectValue placeholder="Select your city" /></SelectTrigger>
                <SelectContent>
                  {content?.cities?.map((c) => (
                    <SelectItem key={c.slug} value={c.name} data-testid={`enquiry-city-opt-${c.slug}`}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <div>
                <Label>Device or brand</Label>
                <Select value={form.brand} onValueChange={changeBrand}>
                  <SelectTrigger data-testid="enquiry-brand-select"><SelectValue placeholder="Pick brand" /></SelectTrigger>
                  <SelectContent>
                    {quoteDevices.map(([slug, name]) => (
                      <SelectItem key={slug} value={slug} data-testid={`enquiry-brand-opt-${slug}`}>{name}</SelectItem>
                    ))}
                    {content.brands.map((b) => (
                      <SelectItem key={b.slug} value={b.slug} data-testid={`enquiry-brand-opt-${b.slug}`}>{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Model</Label>
                <Select value={form.model} onValueChange={changeModel} disabled={!form.brand}>
                  <SelectTrigger data-testid="enquiry-model-select"><SelectValue placeholder="Pick model" /></SelectTrigger>
                  <SelectContent>
                    {[...options, OTHER_MODEL].map((m) => (
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {form.model === OTHER_MODEL && (
              <div>
                <Label>Specify your model *</Label>
                <Input data-testid="enquiry-custom-model" value={form.custom_model} onChange={update("custom_model")} placeholder="e.g. Vivo V30 Pro" />
              </div>
            )}
            <div>
              <Label>Issue</Label>
              <Select value={form.issue} onValueChange={issue => setForm({ ...form, issue, part: "" })}>
                <SelectTrigger data-testid="enquiry-issue-select"><SelectValue placeholder="What's the problem?" /></SelectTrigger>
                <SelectContent>
                  {issues.map((i) => (
                    <SelectItem key={i} value={i}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {form.model && form.issue && (partOptions(priceModel, form.issue).length ? (
              <PartPrices model={priceModel} service={form.issue} selected={form.part} onPick={update("part")} />
            ) : (
              <p className="text-sm font-semibold text-primary">{priceLabel(priceFor(priceModel, form.issue))}</p>
            ))}
            <div>
              <Label htmlFor="enq-msg">Anything else? (optional)</Label>
              <Textarea id="enq-msg" data-testid="enquiry-message-input" maxLength={400} rows={3} value={form.message} onChange={update("message")} placeholder="e.g. Dropped it yesterday, display has vertical lines..." />
            </div>
          </div>
          <Button type="submit" className="w-full mm-btn-primary justify-center" data-testid="enquiry-submit-btn">
            Continue to WhatsApp <ArrowRight className="h-4 w-4" />
          </Button>
          <p className="text-xs text-slate-500 text-center">
            By submitting you agree to be contacted via call / WhatsApp. We don't spam.
          </p>
        </form>
      </SheetContent>
    </Sheet>
  );
}
