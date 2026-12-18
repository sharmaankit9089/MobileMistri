import phoneBrands from "./phoneBrands.json";

export const BRANDS = phoneBrands.map(brand => ({
  ...brand,
  models: Object.values(brand.series).flat(),
}));
export const OTHER_MODEL = "Other model (specify)";

export const CITIES = [
  {"slug": "delhi", "name": "Delhi", "region": "NCR"},
  {"slug": "noida", "name": "Noida", "region": "NCR"},
  {"slug": "gurgaon", "name": "Gurgaon", "region": "NCR"},
  {"slug": "ghaziabad", "name": "Ghaziabad", "region": "NCR"},
  {"slug": "faridabad", "name": "Faridabad", "region": "NCR"},
  {"slug": "hyderabad", "name": "Hyderabad", "region": "South"},
  {"slug": "bangalore", "name": "Bangalore", "region": "South"},
  {"slug": "pune", "name": "Pune", "region": "West"},
  {"slug": "mumbai", "name": "Mumbai", "region": "West"},
  {"slug": "chennai", "name": "Chennai", "region": "South"},
  {"slug": "lucknow", "name": "Lucknow", "region": "North"},
];

export const SERVICES = [
  {"slug": "screen-replacement", "name": "Screen Replacement", "icon": "Smartphone",
   "desc": "Genuine quality OLED/LCD display replacement with 6-month warranty."},
  {"slug": "battery-replacement", "name": "Battery Replacement", "icon": "BatteryCharging",
   "desc": "High-capacity original-grade batteries, health restored to 100%."},
  {"slug": "charging-port", "name": "Charging Port Repair", "icon": "Plug",
   "desc": "Fix loose, slow or dead charging ports — USB-C, Lightning, micro-USB."},
  {"slug": "back-glass", "name": "Back Glass Replacement", "icon": "Square",
   "desc": "Crack-free back panel replacement matched to your model colour."},
  {"slug": "water-damage", "name": "Water Damage Recovery", "icon": "Droplets",
   "desc": "Ultrasonic cleaning + board-level recovery for liquid-damaged phones.",
   "price_from": 1999},
  {"slug": "speaker-mic-camera", "name": "Speaker / Mic / Camera", "icon": "Camera",
   "desc": "Audio and camera module fixes — loudspeaker, earpiece, mic, front/rear cam."},
  {"slug": "software-update", "name": "Software & OS Updates", "icon": "Cpu",
   "desc": "OS flashing, boot-loop fixes, data recovery, account unlock assistance.",
   "price_from": 499},
  {"slug": "diagnostics", "name": "Free Diagnostics", "icon": "Stethoscope",
   "desc": "60-point on-site diagnostic with zero obligation — pay only if we fix it.",
   "price_from": 0},
  {"slug": "logic-board", "name": "Logic Board / Chip-Level Repair", "icon": "Microchip",
   "desc": "Advanced micro-soldering and motherboard repair for water damage, no power, boot loop and IC-level failures."},
];

export const SERVICE_ISSUES = {
  "screen-replacement": "Cracked / broken screen",
  "screen-glass": "Only the screen glass is cracked",
  "battery-replacement": "Battery drains fast",
  "charging-port": "Not charging",
  "wireless-charging": "Wireless charging issue",
  "back-glass": "Back glass broken",
  "camera": "Camera not working",
  "water-damage": "Liquid / water damage",
  "speaker-mic-camera": "Speaker / mic not working",
  "buttons": "Power or volume button issue",
  "sensors": "Sensor issue",
  "vibration": "Vibration not working",
  "hinge": "Hinge damage",
  "sim-slot": "SIM slot issue",
  "software-update": "Software / OS issue",
  "logic-board": "Logic board repair",
  "diagnostics": "Device diagnostics",
  "screen-guard": "Screen guard installation",
};

export const FAQ = [
  {"q": "How does doorstep mobile repair work?",
   "a": "Book via the form, our verified technician reaches your doorstep within 60-90 minutes in service hours, diagnoses the issue in front of you, gives a transparent quote, and fixes it on-site in most cases."},
  {"q": "Do you use genuine parts?",
   "a": "Yes. We use OEM or original-grade parts. The part grade is disclosed to you before repair begins."},
  {"q": "What is the warranty on repairs?",
   "a": "Screen repairs are covered for up to 12 months, batteries for 6 months, and other parts for 3–6 months. Check your invoice for the exact term."},
  {"q": "Is there any visit charge?",
   "a": "A small convenience fee may apply for doorstep visits — fully waived on confirmed repairs. The exact amount is shared with you upfront when you book."},
  {"q": "Which cities do you serve?",
   "a": "Delhi, Noida, Gurgaon, Ghaziabad, Faridabad, Hyderabad, Bangalore, Pune, Mumbai, Chennai, and Lucknow — with more cities launching soon."},
  {"q": "How are technicians vetted?",
   "a": "All technicians undergo background verification, in-house certification, and continuous training. Your data never leaves your phone and repairs happen in front of you."},
];

export const TESTIMONIALS = [
  {"name": "Rohan Mehta", "city": "Gurgaon", "rating": 5,
   "text": "Screen of my iPhone 14 Pro cracked on a Sunday. MobileMistri sent a technician in 90 minutes and fixed it at my desk. Honest pricing, no drama."},
  {"name": "Priya Sharma", "city": "Bangalore", "rating": 5,
   "text": "Battery swap on my OnePlus 11 done at home while I was on a call. Genuine part, clean work, 12-month warranty — nothing to complain about."},
  {"name": "Arjun Kapoor", "city": "Mumbai", "rating": 5,
   "text": "Water-damaged Samsung S24. Authorised service centre wanted a week and a steep quote. MobileMistri revived it in 2 days at a fraction of the cost."},
  {"name": "Nisha Verma", "city": "Delhi", "rating": 5,
   "text": "Pixel 8 charging port repair done at my office. Technician showed every step. Very professional — this is how repair should feel."},
];
