import { Instrument_Serif, Inter_Tight } from "next/font/google";

const serif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const sans = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });

export const fontVariables = `${serif.variable} ${sans.variable}`;
