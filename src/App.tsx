import { useEffect, type ReactNode } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Daftari from "./pages/Daftari";
import { DaftariPrivacy, DaftariTerms } from "./pages/DaftariLegal";

type Route = { title: string; description: string; page: () => ReactNode };

// nginx serves index.html for every path, so these work as real URLs.
const routes: Record<string, Route> = {
  "/daftari": {
    title: "Daftari | M-Pesa bookkeeping app by InkredTech",
    description:
      "Daftari turns your M-Pesa messages into simple books: sales, expenses, debts, stock and reports, kept on your phone with optional Google Drive backup.",
    page: Daftari,
  },
  "/daftari/privacy": {
    title: "Daftari Privacy Policy | InkredTech",
    description: "How the Daftari app handles your information, SMS and Google Drive backups.",
    page: DaftariPrivacy,
  },
  "/daftari/terms": {
    title: "Daftari Terms of Service | InkredTech",
    description: "The terms for using the Daftari app.",
    page: DaftariTerms,
  },
};

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <About />
      <CtaBanner />
      <Contact />
    </>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const route = routes[path];

  useEffect(() => {
    if (!route) return;
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", route.description);
  }, [route]);

  return (
    <>
      <a
        href={route ? "#main" : "#services"}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">{route ? <route.page /> : <Home />}</main>
      <Footer />
    </>
  );
}
