import type React from "react";
import {
	Text as RNText,
	type StyleProp,
	StyleSheet,
	type TextStyle,
} from "react-native";
import { Theme } from "../theme";
import { getFontFamily } from "../theme/helper";

type Variant =
	| "default"
	| "secondary"
	| "danger"
	| "outline"
	| "success"
	| "disabled";

export interface IText {
	children?: React.ReactNode;
	variant?: Variant;
	size?: number;
	h1?: boolean;
	h2?: boolean;
	h3?: boolean;
	h4?: boolean;
	h5?: boolean;
	h6?: boolean;
	p?: boolean;
	small?: boolean;
	xs?: boolean;
	xxs?: boolean;

	full?: boolean;
	weight?: TextStyle["fontWeight"];
	lineHeight?: TextStyle["lineHeight"];
	color?: TextStyle["color"];
	align?: TextStyle["textAlign"];
	paddingVertical?: number;
	paddingHorizontal?: number;
	style?: StyleProp<TextStyle>;
}

export const Text = ({
	children,
	size,
	h1,
	h2,
	h3,
	h4,
	h5,
	h6,
	p,
	xs,
	xxs,
	small,
	weight,
	lineHeight,
	color,
	align,
	full,
	paddingVertical,
	paddingHorizontal,
	style,
}: IText) => {
	const textStyle = StyleSheet.flatten([
		{
			fontSize: Theme.scaling.sFS(14),
			fontFamily: getFontFamily(undefined, weight),
			lineHeight: Theme.scaling.sFS(20),
		},
		{ textAlign: "center" },

		h1 !== undefined && { fontSize: Theme.scaling.sFS(36) },
		h2 !== undefined && { fontSize: Theme.scaling.sFS(28) },
		h3 !== undefined && { fontSize: Theme.scaling.sFS(24) },
		h4 !== undefined && { fontSize: Theme.scaling.sFS(22) },
		h5 !== undefined && { fontSize: Theme.scaling.sFS(18) },
		h6 !== undefined && { fontSize: Theme.scaling.sFS(16) },
		p !== undefined && { fontSize: Theme.scaling.sFS(14) },
		small !== undefined &&
			small !== false && { fontSize: Theme.scaling.sFS(12) },
		xs !== undefined && xs !== false && { fontSize: Theme.scaling.sFS(10) },
		xxs !== undefined && xxs !== false && { fontSize: Theme.scaling.sFS(8) },

		paddingHorizontal !== undefined && {
			paddingHorizontal: Theme.scaling.vS(paddingHorizontal),
		},
		paddingVertical !== undefined && {
			paddingVertical: Theme.scaling.hS(paddingVertical),
		},

		size !== undefined && { fontSize: Theme.scaling.sFS(size) },
		align !== undefined && { textAlign: align },
		weight !== undefined && { fontWeight: weight },
		lineHeight !== undefined && { lineHeight: Theme.scaling.sFS(lineHeight) },
		color !== undefined && { color: color },
		full !== undefined && { width: Theme.scaling.width },
		style,
	]) as TextStyle;

	return <RNText style={textStyle}>{children}</RNText>;
};
