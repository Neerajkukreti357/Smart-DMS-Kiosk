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
});
