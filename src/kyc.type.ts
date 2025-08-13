import type { TextractClientConfig } from "@aws-sdk/client-textract";
import type { TurboModule } from "react-native";

// Tipos de documentos suportados
export enum IKYCDocumentType {
	CRLV = "CRLV",
	RG_FRONT = "RG_FRONT",
	RG_BACK = "RG_BACK",
	RG_FULL = "RG_FULL",
	CNH_FRONT = "CNH_FRONT",
	CNH_BACK = "CNH_BACK",
	CNH_FULL = "CNH_FULL",
	RNE_FRONT = "RNE_FRONT",
	RNE_BACK = "RNE_BACK",
	PASSPORT = "PASSPORT",
	CTPS_FRONT = "CTPS_FRONT",
	CTPS_BACK = "CTPS_BACK",
	ANY = "ANY",
}

// Tipos de imagem aceitos
export enum IKYCImageType {
	PNG = "image/png",
	JPG = "image/jpg",
	JPEG = "image/jpeg",
	PDF = "application/pdf",
	HEIF = "image/heif",
	HEIC = "image/heic",
}

// Ambientes possíveis
export enum IKYCEnv {
	DEV = "DEV",
	PROD = "PROD",
}

// Módulos KYC disponíveis
export enum IKYCModules {
	FACE_LIVENESS = "FACE_LIVENESS",
	DOCUMENT_DETECTOR = "DOCUMENT_DETECTOR",
}

// Configuração do detector de documentos
export interface IKYCDocumentDetectorConfig extends TextractClientConfig {
	// Define quais documentos processar
	flow: {
		document: IKYCDocumentType;
		// Imagem em Base64 do documento
		frontImageBase64: string;
		backImageBase64?: string; // opcional, se houver verso
	}[];

	// Configurações de segurança opcionais
	securitySettings?: {
		useAdb?: boolean;
		useDebug?: boolean;
		useDeveloperMode?: boolean;
	};

	// Configurações de UI e fluxo
	showPopup?: boolean;
	requestTimeout?: number;
	manualCaptureTime?: number;
	manualCaptureEnabled?: boolean;
}

// Configuração do módulo de liveness facial
export interface IKYCFaceLivenessConfig {
	loading?: boolean;
	authBaseUrl?: string;
	livenessBaseUrl?: string;
	certificates?: string[];
	screenCaptureEnabled?: boolean;
	debugModeEnabled?: boolean;
	executeFaceAuth?: boolean;
}

// Resultados de cada módulo
export interface IKYCModuleResultMap {
	[IKYCModules.FACE_LIVENESS]: {
		success: boolean;
		message?: string;
		livenessScore: number;
		imageBase64?: string;
	};
	[IKYCModules.DOCUMENT_DETECTOR]: {
		success: boolean;
		message?: string;
		documentType: IKYCDocumentType;
		documentNumber?: string;
		frontImageBase64?: string;
		backImageBase64?: string;
	};
}

// Resposta tipada para o hook
export type KYCSuccessResponse<
	K extends keyof typeof IKYCModules = keyof typeof IKYCModules
> = {
	[M in K]: {
		moduleName: M;
		signedResponse: IKYCModuleResultMap[typeof IKYCModules[M]];
	};
}[K];

export interface KYCConfig {
	personId: string;
	mobileToken: string;
	environment: IKYCEnv;
	modules?: IKYCModules[];
	faceLivenessConfig?: IKYCFaceLivenessConfig;
	documentDetectorConfig?: IKYCDocumentDetectorConfig;
}

export type ApplyModulesCallback = (config: IKYCDocumentDetectorConfig | IKYCFaceLivenessConfig) => Promise<IKYCModuleResultMap[IKYCModules.DOCUMENT_DETECTOR][]> | IKYCModuleResultMap[IKYCModules.DOCUMENT_DETECTOR][];

// Interface do módulo KYC
export interface IKYC extends TurboModule {
	response: KYCSuccessResponse[] | null;
	initialize(config: KYCConfig, applyModulesCallback?: ApplyModulesCallback): Promise<void>;
}
