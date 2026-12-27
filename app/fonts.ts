import localFont from "next/font/local";

/**
 * Almufti Sans is Mona Sans cut down to what this site uses; Alexandria draws the Arabic.
 * Each file answers for its own script, so both can stand in one line. See fonts/OFL.txt.
 */
const latin = localFont({
  src: "./fonts/almufti-sans-latin.woff2",
  weight: "400 800",
  variable: "--font-latin",
  // The stand-in Next.js adds is Arial for every letter, and Arial also has the Arabic ones:
  // on Windows and Mac it drew them before Alexandria was asked. Ours is in globals.css.
  adjustFontFallback: false,
  declarations: [
    { prop: "font-stretch", value: "100% 115%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-200B, U+2010-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215",
    },
  ],
});

const arabic = localFont({
  src: "./fonts/alexandria-arabic.woff2",
  weight: "300 700",
  variable: "--font-arabic",
  // nor here: it would answer for the Latin letters too
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+200C-200E, U+FB50-FDFF, U+FE70-FEFC" },
  ],
});

export const fontVariables = `${latin.variable} ${arabic.variable}`;
