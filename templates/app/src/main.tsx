import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Sonido } from "./sonido";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error('Faltou <div id="root"> no index.html');

createRoot(root).render(
  <StrictMode>
    <Sonido>
      <App />
    </Sonido>
  </StrictMode>,
);
