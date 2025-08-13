import type React from "react";
import { Platform } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { useAppSafeArea } from "../hooks/useAppSafeArea";
import { useAppTheme } from "../hooks/useAppTheme";
import { useKeyboardHeight } from "../hooks/useKeyboardHeight";
import { Box, type BoxProps } from "./ui/Box";

export interface ScreenProps extends BoxProps {
	title?: string;
	canGoBack?: boolean;
	noPadding?: boolean;
	scrollable?: boolean;
	children: React.ReactNode;
	noPaddingVertical?: boolean;
	noPaddingHorizontal?: boolean;
}

export function Screen({
	style,
	title,
	children,
	canGoBack = false,
	noPadding = false,
	scrollable = false,
	noPaddingVertical = false,
	noPaddingHorizontal = false,
	...boxProps
}: ScreenProps) {
	const { top, bottom } = useAppSafeArea();
	const { colors, spacing } = useAppTheme();
	const keyboardHeight = useKeyboardHeight();

	const paddingTop = noPadding ? 0 : top;
	const basePaddingBottom = noPadding || noPaddingVertical ? 0 : bottom;
	const paddingVertical = noPadding || noPaddingVertical ? undefined : "s24";
	const paddingHorizontal =
		noPadding || noPaddingHorizontal ? undefined : "s20";

	const dynamicPaddingBottom =
		Platform.OS === "android"
			? keyboardHeight + bottom + spacing.s12
			: basePaddingBottom + spacing.s12;

	const Content = (
		<Box
			flex={1}
			backgroundColor="background"
			paddingVertical={paddingVertical}
			paddingHorizontal={paddingHorizontal}
			style={[{ paddingTop, paddingBottom: dynamicPaddingBottom }, style]}
			{...boxProps}
		>
			{children}
		</Box>
	);

	if (scrollable) {
		return (
			<ScrollView
				scrollEnabled
				style={{ flex: 1 }}
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{
					flexGrow: 1,
					backgroundColor: colors.background,
				}}
			>
				{Content}
			</ScrollView>
		);
	}

	return (
		<Box flex={1} backgroundColor="background">
			{Content}
		</Box>
	);
}
