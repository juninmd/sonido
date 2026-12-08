import { oklchToHexCss } from "../../../scripts/lib/oklch.mjs";
import raw from "../../tokens/tokens.css?raw";

/** tokens.css está em oklch; os testes de contraste e paridade comparam em sRGB hex. */
export default oklchToHexCss(raw);
export { oklchToHexCss };
