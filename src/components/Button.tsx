import React from "react";
import {
	ActivityIndicator,
	type StyleProp,
	StyleSheet,
	TouchableOpacity,
	type TouchableOpacityProps,
	type ViewStyle,
} from "react-native";
import { Theme } from "../theme";

type Variant =
	| "default"
	| "secondary"
	| "danger"
	| "outline"
	| "success"
	| "disabled";

export interface IButton {
	children?: React.ReactNode;
	isLoading?: boolean;
	center?: boolean;
	disabled?: boolean;
	width?: ViewStyle["width"];
	height?: ViewStyle["height"];
	full?: boolean;
	fullWidth?: boolean;
	color?: string;
	bgColor?: string;
	radius?: ViewStyle["borderRadius"];
	border?: ViewStyle["borderColor"];

	margin?: ViewStyle["margin"];
	marginTop?: ViewStyle["marginTop"];
	marginBottom?: ViewStyle["marginBottom"];
	marginRight?: ViewStyle["marginRight"];
	marginLeft?: ViewStyle["marginLeft"];
	marginHorizontal?: ViewStyle["marginVertical"];
	marginVertical?: ViewStyle["marginVertical"];

	padding?: ViewStyle["padding"];
	paddingTop?: ViewStyle["paddingTop"];
	paddingBottom?: ViewStyle["paddingBottom"];
	paddingRight?: ViewStyle["paddingRight"];
	paddingLeft?: ViewStyle["paddingLeft"];
	paddingHorizontal?: number;
	paddingVertical?: number;

	onPress?: TouchableOpacityProps["onPress"];

	variant?: Variant;
	style?: StyleProp<ViewStyle>;
}

export const Button = ({
	children,
	isLoading = false,
	disabled = false,
	center = true,
	width,
	height,
	full,
	fullWidth,

	color,
	bgColor,

	radius,
	border,

	margin,
	marginTop,
	marginBottom,
	marginLeft,
	marginRight,

	marginHorizontal,
	marginVertical,

	padding,
	paddingTop,
	paddingBottom,
	paddingLeft,
	paddingRight,
	paddingHorizontal,
	paddingVertical,

	onPress,
	variant,

	style,
}: IButton) => {
	const buttonStyle = StyleSheet.flatten([
		{ height: Theme.scaling.vS(42) },
		center !== undefined && { justifyContent: "center", alignItems: "center" },

		width !== undefined && { width: width },
		fullWidth !== undefined && { width: "100%" },
		full !== undefined && { flexGrow: 1 },
		height !== undefined && { height: height },
		bgColor !== undefined && { backgroundColor: bgColor },
		radius !== undefined && { borderRadius: radius },
		border !== undefined && { borderColor: border, borderWidth: 1 },

		margin !== undefined && { margin: margin },
		marginTop !== undefined && { marginTop: marginTop },
		marginBottom !== undefined && { marginBottom: marginBottom },
		marginRight !== undefined && { marginRight: marginRight },
		marginLeft !== undefined && { marginLeft: marginLeft },
		marginHorizontal !== undefined && {
			marginHorizontal: marginHorizontal,
		},
		marginVertical !== undefined && {
			marginVertical: marginVertical,
		},

		padding !== undefined && { padding: padding },
		paddingTop !== undefined && { paddingTop: paddingTop },
		paddingBottom !== undefined && { paddingBottom: paddingBottom },
		paddingRight !== undefined && { paddingRight: paddingRight },
		paddingLeft !== undefined && { paddingLeft: paddingLeft },
		paddingHorizontal !== undefined && {
			paddingHorizontal: Theme.scaling.hS(paddingHorizontal),
		},
		paddingVertical !== undefined && {
			paddingVertical: Theme.scaling.vS(paddingVertical),
		},
		isLoading && {
			opacity: 0.8,
		},
		style,
	]) as ViewStyle;

	return (
		<TouchableOpacity
			onPress={onPress}
			style={buttonStyle}
			disabled={disabled || isLoading}
			activeOpacity={0.8}
		>
			{isLoading ? (
				<ActivityIndicator color={color} size={Theme.scaling.moderate(20)} />
			) : (
				React.Children.map(children, (child) => {
					if (React.isValidElement(child)) {
						return React.cloneElement(
							child,
							variant && { variant: variant, color: color } as never,
						);
					}
					return child; // Se o filho não for um elemento React válido, apenas o renderiza
				})
			)}
		</TouchableOpacity>
	);
};

export const SecondaryButton = (props: IButton) => {
	const style = {
		color: props.color || Theme.colors.textSecondary,
		bgColor: Theme.colors.white,
		variant: "default",
	} as IButton;

	return (
		<Button {...props} {...style}>
			{props.children}
		</Button>
	);
};

export const PrimaryButton = (props: IButton) => {
	let style = {
		color: props.color || Theme.colors.white,
		bgColor: Theme.colors.primary,
		variant: "default",
	} as IButton;

	const isDisabled = props?.disabled;

	if (isDisabled) {
		style = {
			color: Theme.colors.textPrimaryDisabled,
			bgColor: Theme.colors.disabled,
			variant: "default",
		};
	}

	return (
		<Button {...props} {...style} disabled={isDisabled}>
			{props.children}
		</Button>
	);
};

export const OutlineButton = (props: IButton) => {
	let style = {
		color: props.color || Theme.colors.textSecondary,
		bgColor: Theme.colors.white,
		border: Theme.colors.textSecondary,
		variant: "default",
	} as IButton;

	const isDisabled = props?.disabled;

	if (isDisabled) {
		style = {
			color: Theme.colors.textPrimaryDisabled,
			bgColor: Theme.colors.disabled,
			variant: "default",
		};
	}
	return (
		<Button {...props} {...style}>
			{props.children}
		</Button>
	);
};

export const LinkButton = (props: IButton) => {
	const style = {
		color: props.color || Theme.colors.textSecondary,
		bgColor: Theme.colors.transparent,
		variant: "default",
		height: "auto",
	} as IButton;

	return (
		<Button {...props} {...style}>
			{props.children}
		</Button>
	);
};
