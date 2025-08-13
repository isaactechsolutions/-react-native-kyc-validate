import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "./useAppTheme";

export function useAppSafeArea() {
  const issets = useSafeAreaInsets();
  const { spacing } = useAppTheme();

  return {
    top: Math.max(issets.top, spacing.s24),
    bottom: Math.max(issets.bottom, spacing.s24),
    left: Math.max(issets.left, spacing.s20),
    right: Math.max(issets.right, spacing.s20),
  };
}
