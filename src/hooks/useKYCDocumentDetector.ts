import {
	AnalyzeDocumentCommand,
	TextractClient,
} from "@aws-sdk/client-textract";
import type {
	IKYCDocumentDetectorConfig,
	IKYCModuleResultMap,
	IKYCModules,
} from "../kyc.type";

export function useKYCDocumentDetector(config: IKYCDocumentDetectorConfig) {
	const applyDocumentDetector = async (): Promise<
		IKYCModuleResultMap[IKYCModules.DOCUMENT_DETECTOR][]
	> => {
		if (!config.flow || config.flow.length === 0) {
			throw new Error("No documents defined in flow");
		}

		const client = new TextractClient(config);

		const results: IKYCModuleResultMap[IKYCModules.DOCUMENT_DETECTOR][] = [];

		for (const doc of config.flow) {
			const buffer = Buffer.from(doc.frontImageBase64, "base64");

			const command = new AnalyzeDocumentCommand({
				Document: { Bytes: buffer },
				FeatureTypes: ["FORMS", "TABLES"],
			});

			const response = await client.send(command);

			// Extrai texto detectado
			const documentText =
				response.Blocks?.map((b) => b.Text)
					.filter(Boolean)
					.join(" ") || "";

			results.push({
				success: true,
				message: documentText,
				documentType: doc.document,
				frontImageBase64: doc.frontImageBase64,
				backImageBase64: doc.backImageBase64 || "",
			});
		}

		return results;
	};

	return { applyDocumentDetector };
}
