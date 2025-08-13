const palette = {
  royalBlue50: "#F2F7FB",
  royalBlue100: "#E6EEF8",
  royalBlue200: "#CCDDF1",
  royalBlue400: "#99BBE3",
  royalBlue600: "#6699D4",
  royalBlue800: "#3377C6",
  royalBlue: "#0052B4",
  royalBlue900: "#004493",
  royalBlue950: "#00224A",

  londonRain50: "#ebf9ff",
  londonRain100: "#d1f2ff",
  londonRain200: "#aee9ff",
  londonRain300: "#76deff",
  londonRain400: "#35c9ff",
  londonRain500: "#07a6ff",
  londonRain600: "#0080ff",
  londonRain700: "#0067ff",
  londonRain800: "#0055d7",
  londonRain900: "#0052B4", // default
  londonRain950: "#062f65",

  linerBackgroundPrimary: "#002967",
  linerBackgroundSecondary: "#020407",

  nobleBlack: "#202227",
  nobleBlack200: "#0000001A",
  nobleBlack300: "#b5bac4",
  nobleBlack400: "#8c95a4",
  nobleBlack500: "#6e7989",
  nobleBlack600: "#586071",
  nobleBlack700: "#484f5c",

  charcoal50: "#F4F4F4",
  charcoal100: "#E8E8E8",
  charcoal200: "#D1D1D1",
  charcoal400: "#A3A3A3",
  charcoal600: "#767676",
  charcoal800: "#484848",
  charcoal900: "#1A1A1A",

  slateGray: "#4D4D4D",
  gray45: "#737373",

  hedgeGarden50: "#effeef",
  hedgeGarden100: "#d9ffd9",
  hedgeGarden200: "#b5fdb6",
  hedgeGarden300: "#7cf980",
  hedgeGarden400: "#3cec42",
  hedgeGarden500: "#13d41a",
  hedgeGarden600: "#08a30e", // default
  hedgeGarden700: "#0b8a10",
  hedgeGarden800: "#0f6c13",
  hedgeGarden900: "#0e5913",
  hedgeGarden950: "#013205",

  diabloRed50: "#fff1f0",
  diabloRed100: "#ffdfdd",
  diabloRed200: "#ffc4c1",
  diabloRed300: "#ff9a95",
  diabloRed400: "#ff6159",
  diabloRed500: "#ff3126",
  diabloRed600: "#fc1206",
  diabloRed700: "#ce0a00", // default
  diabloRed800: "#af0d05",
  diabloRed900: "#90120c",
  diabloRed950: "#500400",

  ghostWhite: "#F8F8F8",

  eerieBlack50: "#f6f7f7",
  eerieBlack100: "#e3e4e4",
  eerieBlack200: "#c6c9c8",
  eerieBlack300: "#a1a7a3",
  eerieBlack400: "#7d8480",
  eerieBlack500: "#636966",
  eerieBlack600: "#4e5351",
  eerieBlack700: "#404542",
  eerieBlack800: "#363938",
  eerieBlack900: "#2f3231",
  eerieBlack950: "#1B1D1C", // default

  warning25: "#E0A500",
  warning50: "#fff5cc",
  warning100: "#ffea94",
  warning200: "#ffcc00",
  warning300: "#f0c000",
  warning400: "#e0b400",
  warning500: "#cca300",
  warning600: "#bd9700",
  warning700: "#a38300",
  warning800: "#8a6e00",
  warning900: "#614e00",
  warning950: "#423500",

  white: "#ffffff",
  black: "#000000",
  black2: "#05182E",
  overlay20: "rgba(25, 16, 21, 0.2)",
  overlay50: "rgba(25, 16, 21, 0.5)",
} as const;

const Colors = {
  palette,
  bgSemiTransparent: "rgba(125, 125, 125, 0.25)",
  transparent: "rgba(0, 0, 0, 0)",
  background: "rgba(255, 255, 255, 1)",

  textPrimary: palette.nobleBlack,
  textPrimaryDisabled: palette.nobleBlack600,
  textSecondary: palette.royalBlue,

  title: palette.eerieBlack950,
  subtitle: palette.eerieBlack400,

  border: palette.eerieBlack100,
  focus: palette.royalBlue,

  primary: palette.royalBlue,
  secondary: palette.white,
  textField: palette.eerieBlack950,

  disabled: palette.royalBlue200,
  textDisabled: palette.eerieBlack500,

  placeholder: palette.eerieBlack600,
  error: palette.diabloRed700,
  errorBackground: palette.diabloRed100,

  black: palette.black,
  white: palette.white,
  success: palette.hedgeGarden600,
} as const;

export { palette };

export default Colors;
