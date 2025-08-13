import type { PropsWithChildren } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Theme } from "../theme";
import { Text } from "./Text";
import { Box } from "./ui/Box";

export interface RadioGroupItemProps extends PropsWithChildren {
	value: string;
	checked?: boolean;
	onPress?: (value: string) => void;
}

export const RadioGroupItem: React.FC<RadioGroupItemProps> = ({
	children,
	value,
	checked,
	onPress,
}) => {
	return (
		<TouchableOpacity
            activeOpacity={0.7}
			onPress={() => onPress && onPress(value)}
		>
			<Box
				flex={1}
				gap="s12"
				padding="s16"
				borderWidth={1}
				borderRadius={16}
				flexDirection="row"
				borderColor="royalBlue200"
			>
				{children}
				<Box
					borderWidth={1}
					borderColor="royalBlue600"
					width={Theme.scaling.moderate(20)}
					height={Theme.scaling.moderate(20)}
					borderRadius={Theme.scaling.moderate(20)}
					backgroundColor={checked === true ? "primary" : "white"}
				>
					<Text color={Theme.colors.white} style={styles.icon}>
						L
					</Text>
				</Box>
			</Box>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	icon: {
		top: -2,
		right: -1,
		fontWeight: 900,
		transform: [{ rotate: "45deg" }, { scaleX: -1 }],
	},
});
