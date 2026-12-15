import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/grenze-gotisch/600.css";
import "@fontsource/mrs-saint-delafield";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
// Fuentes de las letras recortadas del nombre (CutoutName): solo el subconjunto latino.
import "@fontsource/alfa-slab-one/latin-400.css";
import "@fontsource/anton/latin-400.css";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/rubik-mono-one/latin-400.css";
import "@fontsource/ultra/latin-400.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { installCaseReturn } from "@/lib/case-transition";
import { browserLanguages, readStoredLang, resolveEntryPath } from "@/lib/locale";

// Spanish-preferring visitors who open an English URL land on /es/… before first paint.
const entry = resolveEntryPath(window.location, readStoredLang(), browserLanguages());
if (entry) window.history.replaceState(window.history.state, "", entry);

// Antes que el router: la vuelta animada ficha → portada intercepta su popstate.
installCaseReturn();

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </BrowserRouter>
);
