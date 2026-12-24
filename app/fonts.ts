import localFont from "next/font/local";

/**
 * Readex Pro draws Arabic and Latin as one family, so both languages speak in one voice.
 * One variable file per script. SIL Open Font License, see fonts/OFL.txt.
 */
const arabic = localFont({
  src: "./fonts/readex-pro-arabic.woff2",
  weight: "160 700",
  variable: "--font-arabic",
  // no Arial fallback here: it would answer for the Latin letters too
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+200C-200E, U+FB50-FDFF, U+FE70-FEFC" },
  ],
});

const latin = localFont({
  src: "./fonts/readex-pro-latin.woff2",
  weight: "160 700",
  variable: "--font-latin",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-200B, U+2010-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215",
    },
  ],
});

export const fontVariables = `${arabic.variable} ${latin.variable}`;
