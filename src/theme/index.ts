import colors from "./colors";
import scaling from "./scaling";
import { spacing } from "./spacing";
import { $styles } from "./styles";
import { timing } from "./timing";

export const Theme = {
	colors: colors,
	timing: timing,
	global: $styles,
	spacing: spacing,
	scaling: scaling,
};

export type ThemeType = typeof Theme;