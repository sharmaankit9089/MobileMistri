export const PHONE = "+919650061347";
export const PHONE_LABEL = "+91 96500 61347";
export const EMAIL = "info@mobilemistri.com";

export const whatsapp = (message = "Hi MobileMistri! I need help with my device.") =>
  `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(message)}`;

// Browsers can restrict site storage. A guest should still be able to book.
export function readLocal(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function saveLocal(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Keep the in-memory selection. */ }
}
