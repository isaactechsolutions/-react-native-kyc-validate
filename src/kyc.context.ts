import { createContext } from "react";
import type { IKYC } from "./kyc.type";

export const KYCContext = createContext<IKYC>({} as IKYC);