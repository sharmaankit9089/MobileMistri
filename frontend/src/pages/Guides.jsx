import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useSEO } from "../lib/useSEO";

const guides = [
  {
    label: "Before your visit", title: "How do I find my device model?", image: "phone",
    text: "On an iPhone or iPad, open Settings, then General and About. Look for Model Name. On a MacBook, choose About This Mac from the Apple menu. On Android, search Settings for About phone. If the device won’t start, check the box or your invoice. We only need the model name to start a quote.",
  },
  {
    label: "Screen repairs", title: "Is it the glass or the display?", image: "cracked",
    text: "Look at the screen with the display on. Lines, black patches or flickering can point to a damaged display beneath the glass. Tell the technician if touch stops responding in any area. They can check the screen and explain which part needs replacing before you agree to the repair.",
  },
  {
    label: "After the repair", title: "What should I test before paying?", image: "ipad",
    text: "Try the repaired feature first. For a screen, check brightness and touch in all four corners. For a charging port, plug in your usual cable. Then check the camera, speakers and buttons. Keep your invoice for any warranty questions.",
  },
];

export function GuideCards() {
  const [open, setOpen] = useState(null);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {guides.map(({ label, title, image, text }) => (
        <button key={title} className="relative rounded-2xl border text-left overflow-hidden min-h-52 flex flex-col items-start p-6 bg-white"
          aria-expanded={open === title} onClick={() => setOpen(open === title ? null : title)}>
          <span className="text-primary text-sm font-bold">{label}</span>
          {open === title ? <span className="my-3 text-sm leading-relaxed">{text}</span> : (
            <>
              <span className="font-display text-xl leading-tight mt-3 mb-6 w-[68%]">{title}</span>
              <img src={`/images/${image}.webp`} alt="" loading="lazy" className="absolute -right-[8%] bottom-0 w-[37%]" />
            </>
          )}
          <span className="mm-link mt-auto text-sm">{open === title ? <><ArrowLeft size={16} /> Back</> : <>Learn more <ArrowRight size={16} /></>}</span>
        </button>
      ))}
    </div>
  );
}

export default function Guides() {
  useSEO({ title: "Device repair guides | MobileMistri", description: "How to identify your model, explain the problem and check a repair." });
  return (
    <div className="mm-container support-page">
      <h1 className="mb-8">Device repair guides</h1>
      <GuideCards />
      <Link to="/book" className="mm-btn-primary mt-8">Book a repair <ArrowRight size={18} /></Link>
    </div>
  );
}
