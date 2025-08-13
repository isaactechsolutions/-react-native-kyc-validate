import { createBox } from "@shopify/restyle";
import type { ThemeType } from "../../theme";

export const Box = createBox<ThemeType | any>();
export type BoxProps = React.ComponentProps<typeof Box>;
