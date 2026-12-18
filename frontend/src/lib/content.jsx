import { createContext, useContext, useState } from "react";
import { BRANDS, CITIES, SERVICES, FAQ, TESTIMONIALS } from "./contentData";
import { readLocal, saveLocal } from "./guest";

const content = {
  brands: BRANDS, cities: CITIES, services: SERVICES,
  faq: FAQ, testimonials: TESTIMONIALS,
};
const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [city, setCity] = useState(() => CITIES.find(c => c.slug === readLocal("mm_city")));

  function chooseCity(next) {
    setCity(next);
    saveLocal("mm_city", next.slug);
  }

  return (
    <ContentContext.Provider value={{ content, city, chooseCity }}>
      {children}
    </ContentContext.Provider>
  );
}

export const useContent = () => {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be inside ContentProvider");
  return ctx;
};
