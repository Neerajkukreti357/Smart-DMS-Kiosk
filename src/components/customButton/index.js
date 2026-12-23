import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { height, width } from "../../themes/spacing";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

import React from "react";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { useSelector } from "react-redux";

const CustomButton = ({ title, buttonStyle, titleStyle, theme, onPress }) => {
  const { primaryColor } = useSelector((state) => state.persist);
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        ...styles.button,
        backgroundColor: primaryColor || colors.primaryColor,
        ...buttonStyle,
      }}
    >
      <Text
        style={{
          ...styles.buttonText,
          color: colors.white,
          ...titleStyle,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    width: height * 0.14,
    height: height * 0.03,
    borderRadius: height * 0.007,
    alignItems: "center",
    justifyContent: "center",
    // paddingHorizontal: 25,
    // paddingVertical: 5,
  },
  buttonText: {
    fontSize: fontSizes.f10,
    fontFamily: fontFamily.light,
    includeFontPadding: false,
  },
});
