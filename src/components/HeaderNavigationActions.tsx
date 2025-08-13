import type React from "react";
import BackIcon from "../assets/Back.icon";
import { LinkButton } from "./Button";
import { Box } from "./ui/Box";

interface HeaderNavigationActionsProps extends React.PropsWithChildren {
	iconColor?: string;
	goBack?: () => void;
}

export const HeaderNavigationActions: React.FC<
	HeaderNavigationActionsProps
> = ({ iconColor, goBack, children }) => {
	return (
		<Box
			flex={0}
			marginBottom="s12"
			alignItems="center"
			flexDirection="row"
			justifyContent="flex-start"
		>
			<LinkButton paddingHorizontal={12} onPress={goBack}>
				<BackIcon size={18} color={iconColor} />
			</LinkButton>
			{children}
		</Box>
	);
};
