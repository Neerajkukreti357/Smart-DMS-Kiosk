import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";

export const styles = StyleSheet.create({
  text: {
    color: colors.white,
    fontSize: fontSizes.f12,
    fontFamily: fontFamily.medium,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: height * 0.05,
  },
  container: {
    backgroundColor: colors.white,
    padding: height * 0.015,
    borderRadius: height * 0.01,
  },
  img: {
    height: height * 0.03,
    width: height * 0.03,
  },
  htmlText: {
    fontSize: fontSizes.f4,
    fontFamily: fontFamily.regular,
    color: colors.white,
  },
  storyText: {
    fontSize: fontSizes.f6,
    fontFamily: fontFamily.regular,
  },
});
