import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { type PropsWithChildren, useCallback, useState } from "react";
import { KYCContext } from "./kyc.context";
import {
	type ApplyModulesCallback,
	type IKYCDocumentDetectorConfig,
	type IKYCFaceLivenessConfig,
	IKYCModules,
	type KYCConfig,
	type KYCSuccessResponse,
} from "./kyc.type";
import { DocumentChooseTypeView } from "./pages/DocumentChooseType";

const Stack = createNativeStackNavigator();

export function KYCProvider({ children }: PropsWithChildren) {
	const [response, setResponse] = useState<KYCSuccessResponse[] | null>(null);

	const initialize = useCallback(
		async (config: KYCConfig, applyModulesCallback?: ApplyModulesCallback) => {
			const activeModules = config.modules || [];

			const results = await Promise.all(
				activeModules.map(async (module) => {
					if (module === IKYCModules.FACE_LIVENESS && applyModulesCallback) {
						await applyModulesCallback(
							config.faceLivenessConfig as IKYCFaceLivenessConfig,
						);

						return {
							moduleName: module,
							signedResponse: {
								success: true,
								livenessScore: 1,
								message: "Face Liveness simulated",
							},
						} as KYCSuccessResponse;
					}

					if (
						module === IKYCModules.DOCUMENT_DETECTOR &&
						applyModulesCallback
					) {
						const detectorResult = await applyModulesCallback(
							config.documentDetectorConfig as IKYCDocumentDetectorConfig,
						);

						return {
							moduleName: module,
							signedResponse: detectorResult,
						} as unknown as KYCSuccessResponse;
					}

					return null as unknown as KYCSuccessResponse;
				}),
			);

			const result = results.filter(Boolean);
			setResponse(result ?? null);
		},
		[],
	);

	return (
		<KYCContext.Provider value={{ response, initialize }}>
			<Stack.Navigator initialRouteName="DocumentChooseType">
				<Stack.Screen
					name="DocumentChooseType"
					component={DocumentChooseTypeView}
					options={{
						headerShown: false,
					}}
				/>
				{/* <Stack.Screen
					name="DocumentInstruction"
					component={DocumentInstructionView}
					options={{
						headerShown: false,
					}}
				/>
				<Stack.Screen
					name="DocumentChoosePicture"
					component={DocumentChoosePictureView}
					options={{
						headerShown: false,
					}}
				/> */}
			</Stack.Navigator>
			{children}
		</KYCContext.Provider>
	);
}
