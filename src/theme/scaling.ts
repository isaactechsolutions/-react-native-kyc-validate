import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("screen");

const guidelineBaseWidth = 350;
const guidelineBaseHeight = 680;

const horizontalScale = (size: number) =>
  Math.round((width / guidelineBaseWidth) * size);
const verticalScale = (size: number) =>
  Math.round((height / guidelineBaseHeight) * size);
const moderateScale = (size: number, factor = 1) =>
  Math.round(size + (horizontalScale(size) - size) * factor);

const scaling = {
  height,
  hS: horizontalScale,
  sFS: moderateScale,
  vS: verticalScale,
  moderate: moderateScale,
  width,
};

export default scaling;

export { height, width };
