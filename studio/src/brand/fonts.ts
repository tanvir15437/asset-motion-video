import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSans";
import { loadFont as loadBengali } from "@remotion/google-fonts/NotoSansBengali";

loadInstrument("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
loadBengali("normal", { weights: ["500", "600"], subsets: ["bengali"] });

export const fontStack = `"Instrument Sans", "Noto Sans Bengali", sans-serif`;
