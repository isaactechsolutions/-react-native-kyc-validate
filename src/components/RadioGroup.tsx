import React, { type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { Theme } from "../theme";
import { RadioGroupItem, type RadioGroupItemProps } from "./RadioGroupItem";

interface RadioGroupProps {
	children: ReactNode;
	onValueChange: (newValue: string) => void;
	value: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
	children,
	onValueChange,
	value,
}) => {
	const handleItemPress = (itemValue: string) => {
		onValueChange(itemValue);
	};

	const childrenWithProps = React.Children.map(children, (child) => {
		if (
			React.isValidElement<RadioGroupItemProps>(child) &&
			child.type === RadioGroupItem
		) {
			return React.cloneElement(child, {
				checked: child.props.value === value && value !== "",
				onPress: handleItemPress,
			});
		}
		return child;
	});

	return <View style={styles.group}>{childrenWithProps}</View>;
};

const styles = StyleSheet.create({
	item: {
		width: "100%",
	},
	group: {
		flex: 1,
		gap: Theme.scaling.vS(12),
	},
});
