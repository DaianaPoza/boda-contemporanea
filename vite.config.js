import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const esVistaDesarrollo = mode === "github-dev";

  return {
    plugins: [react()],

    base: esVistaDesarrollo
      ? "/boda-minimalista-contemporanea-dev/"
      : "/boda-minimalista-contemporanea/",
  };
});