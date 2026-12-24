import React from "react";
import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";

const pages = import.meta.glob<{ default: React.ComponentType<any> }>("./Pages/**/*.tsx", {
  eager: true,
});

createInertiaApp({
  title: (title) => (title ? `${title} - SIMINV SMPN 2 Katapang` : "SIMINV - Sistem Manajemen Inventaris SMPN 2 Katapang"),
  resolve: (name) => {
    const page = pages[`./Pages/${name}.tsx`];
    if (!page) {
      throw new Error(`Inertia page not found: ./Pages/${name}.tsx`);
    }
    return page;
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
  progress: {
    color: "#1A3673",
  },
});
