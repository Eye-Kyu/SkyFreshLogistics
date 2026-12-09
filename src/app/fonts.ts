import localFont from "next/font/local";

// Fontjoy pairing (fontjoy.com): Montserrat heading, Lora subheading,
// Hind Madurai body. Self-hosted via @fontsource, so there are no runtime
// requests to Google Fonts.
export const fontDisplay = localFont({
  src: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
  variable: "--ff-display",
  weight: "100 900",
  display: "swap",
});

export const fontSub = localFont({
  src: "../../node_modules/@fontsource-variable/lora/files/lora-latin-wght-normal.woff2",
  variable: "--ff-sub",
  weight: "400 700",
  display: "swap",
});

export const fontSans = localFont({
  src: [
    { path: "../../node_modules/@fontsource/hind-madurai/files/hind-madurai-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/hind-madurai/files/hind-madurai-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/hind-madurai/files/hind-madurai-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/hind-madurai/files/hind-madurai-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--ff-body",
  display: "swap",
});
