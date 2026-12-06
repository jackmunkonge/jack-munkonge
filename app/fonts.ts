import { Geist, Geist_Mono } from "next/font/google";

// One family for everything: Light for display and titles, Regular for reading, Mono for labels and buttons.
const sans = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const fontVariables = `${sans.variable} ${mono.variable}`;
