type Weight =
  | "normal"
  | "bold"
  | "100"
  | "200"
  | "300"
  | "400"
  | "500"
  | "600"
  | "700"
  | "800"
  | "900"
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | "ultralight"
  | "thin"
  | "light"
  | "medium"
  | "regular"
  | "semibold"
  | "condensedBold"
  | "condensed"
  | "heavy"
  | "black"
  | undefined;

export const getFontFamily = (
  baseFont = "Inter",
  weight: Weight = "normal"
) => {
  switch (weight.toString()) {
    case "100":
      return `${baseFont}-Thin`;
    case "200":
      return `${baseFont}-ExtraLight`;
    case "300":
      return `${baseFont}-Light`;
    case "400":
    case "normal":
      return `${baseFont}-Regular`;
    case "500":
      return `${baseFont}-Medium`;
    case "600":
      return `${baseFont}-SemiBold`;
    case "700":
    case "bold":
      return `${baseFont}-Bold`;
    case "800":
      return `${baseFont}-ExtraBold`;
    case "900":
      return `${baseFont}-Black`;
    default:
      return `${baseFont}-Regular`;
  }
};
