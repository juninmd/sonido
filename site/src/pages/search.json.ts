import type { APIRoute } from "astro";
import { searchIndex } from "../lib/search";

// Índice da busca (⌘K) num arquivo à parte: só é baixado quando a pessoa abre a busca.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(searchIndex), { headers: { "Content-Type": "application/json" } });
