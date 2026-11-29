import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/space-grotesk";
import { LanguageProvider } from "@/context/LanguageContext";
import { browserLanguages, readStoredLang, resolveEntryPath } from "@/lib/locale";

// Spanish-preferring visitors who open an English URL land on /es/… before first paint.
const entry = resolveEntryPath(window.location, readStoredLang(), browserLanguages());
if (entry) window.history.replaceState(window.history.state, "", entry);

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </BrowserRouter>
);
