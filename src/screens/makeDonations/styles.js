import { height, width } from "../../themes/spacing";

import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 15,
    flexDirection: "row",
  },
  container2: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: height * 0.01,
  },
  tags: {
    borderWidth: height * 0.0015,
    borderRadius: height * 0.19,
    width: height * 0.11,
    height: height * 0.031,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: fontSizes.f6,
    fontFamily: fontFamily.regular,
  },
  text2: {
    fontSize: fontSizes.f10,
    color: colors.secondaryColor,
    fontFamily: fontFamily.semiBold,
  },
  img: {
    width: "90%",
    height: height * 0.25,
    borderRadius: height * 0.01,
  },
  detailContainer: {
    borderWidth: height * 0.0015,
    borderRadius: height * 0.01,
    padding: height * 0.01,
  },
});
