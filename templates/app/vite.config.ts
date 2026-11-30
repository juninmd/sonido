import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// O servidor do Vite (dev e preview) já devolve o index.html em qualquer rota: /clientes funciona ao recarregar.
export default defineConfig({
  plugins: [react()],
});
