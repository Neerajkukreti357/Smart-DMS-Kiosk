import { height, width } from "../../themes/spacing";

import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";

export const styles = StyleSheet.create({
  text: {
    fontSize: fontSizes.f12,
    fontFamily: fontFamily.regular,
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 15,
  },

  render: {
    width: height * 0.11,
  },
  buyButtonStyle: {
    height: height * 0.022,
    width: height * 0.048,
    borderRadius: height * 0.005,
  },
  arrow: {
    height: height * 0.02,
    width: height * 0.02,
  },
  fundRender: {
    height: undefined,
    width: height * 0.18,
    gap: height * 0.01,
  },
});
