import IdentificationCardIcon from "../assets/IdentificationCardIcon.icon";
import { PrimaryButton } from "../components/Button";
import { HeaderNavigationActions } from "../components/HeaderNavigationActions";
import { RadioGroup } from "../components/RadioGroup";
import { RadioGroupItem } from "../components/RadioGroupItem";
import { Screen } from "../components/Screen";
import { Text } from "../components/Text";
import { Box } from "../components/ui/Box";
import { Theme } from "../theme";

export const DocumentChooseTypeView: React.FC = () => {
	return (
		<Screen scrollable noPaddingHorizontal>
			<Box paddingTop="s20">
				<HeaderNavigationActions goBack={goBack} />
			</Box>
			<Box flex={1} paddingHorizontal="s20" marginTop="s24">
				<Box flex={1} gap="s12">
					<Box paddingHorizontal="s24">
						<Text
							size={20}
							weight={500}
							lineHeight={26}
							color={Theme.colors.title}
						>
							{translate("document.page.choose-type.title")}
						</Text>
					</Box>

					<Box flexDirection="row">
						<RadioGroup
							value={form.documentType}
							onValueChange={(value) => updateField("documentType", value)}
						>
							<RadioGroupItem key="PASSPORT" value="PASSPORT">
								<IdentificationCardIcon />
								<Text
									p
									weight={500}
									color={Theme.colors.title}
									style={{ flex: 1, textAlign: "left" }}
								>
									{translate("document.page.choose-type.passport.title")}
								</Text>
							</RadioGroupItem>
							<RadioGroupItem key="RG" value="RG">
								<IdentificationCardIcon />
								<Text
									p
									weight={500}
									color={Theme.colors.title}
									style={{ flex: 1, textAlign: "left" }}
								>
									{translate("document.page.choose-type.rg.title")}
								</Text>
							</RadioGroupItem>
							<RadioGroupItem key="CNH" value="CNH">
								<IdentificationCardIcon />
								<Text
									p
									weight={500}
									color={Theme.colors.title}
									style={{ flex: 1, textAlign: "left" }}
								>
									{translate("document.page.choose-type.cnh.title")}
								</Text>
							</RadioGroupItem>
							<RadioGroupItem key="PDF" value="PDF">
								{PDFIcon}
								<Text
									p
									weight={500}
									color={Theme.colors.title}
									style={{ flex: 1, textAlign: "left" }}
								>
									{translate("document.page.choose-type.pdf.title")}
								</Text>
							</RadioGroupItem>
						</RadioGroup>
					</Box>
				</Box>
				<PrimaryButton
					radius={100}
					disabled={!form.documentType}
					onPress={() =>
						navigation.navigate("OCR", { screen: "DocumentInstruction" })
					}
				>
					<Text p weight={500}>
						{translate("document.page.choose-type.button-next.title")}
					</Text>
				</PrimaryButton>
			</Box>
		</Screen>
	);
};
