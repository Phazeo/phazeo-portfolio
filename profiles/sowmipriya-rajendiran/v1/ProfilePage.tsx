import "./styles.css";

import { useEffect } from "react";

import { Chatbot } from "./components/Chatbot";
import { Preloader } from "./components/Preloader";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";
import { HomePage } from "./pages/Home";
import { WorkPage } from "./pages/Work";
import { type Route, RouterProvider } from "./router";
import { applyJobSearchSeo } from "./seo";

const TITLES: Record<Route, string> = {
  home: "",
  work: "Work",
  about: "About",
  contact: "Contact",
};

function Page({ route }: { route: Route }) {
  // Keep the SEO title for home; prefix the page name elsewhere.
  useEffect(() => {
    const base = document.title.replace(/^(Work|About|Contact) · /, "");
    document.title = TITLES[route] ? `${TITLES[route]} · ${base}` : base;
  }, [route]);

  switch (route) {
    case "work":
      return <WorkPage />;
    case "about":
      return <AboutPage />;
    case "contact":
      return <ContactPage />;
    default:
      return <HomePage />;
  }
}

/**
 * Sowmipriya Portfolio - Version 1
 * A small multi-page site (Home, Work, About, Contact) with curtain page
 * transitions, a greeting preloader and a Q&A chatbot.
 */
export default function SowmipriyaProfilePage() {
  useEffect(() => applyJobSearchSeo(), []);

  return (
    <div className="sr-root relative min-h-screen">
      <Preloader />
      <RouterProvider>{(route) => <Page key={route} route={route} />}</RouterProvider>
      <Chatbot />
    </div>
  );
}
