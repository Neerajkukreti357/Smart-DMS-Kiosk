import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { height, width } from "../../themes/spacing";

import React from "react";
// import { TouchableOpacity } from "react-native-gesture-handler";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { useSelector } from "react-redux";

const SelectionBox = ({ text, onPress, boxStyle, textStyle, disabled }) => {
  const { primaryColor } = useSelector((state) => state.persist);
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={{
        ...styles.box,
        ...boxStyle,
        borderColor: primaryColor,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <Text style={{ ...styles.text, ...textStyle }}>{text}</Text>
    </TouchableOpacity>
  );
};

export default SelectionBox;

const styles = StyleSheet.create({
  box: {
    borderWidth: height * 0.0012,
    borderRadius: height * 0.007,
    width: height * 0.08,
    height: height * 0.035,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: fontSizes.f6,
    fontFamily: fontFamily.regular,
    includeFontPadding: false,
  },
});
