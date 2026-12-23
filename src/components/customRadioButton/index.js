import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import React from "react";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";

const CustomRadioButton = ({ label, selected, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(label)}
      activeOpacity={0.8}
    >
      <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
        {selected && <View style={styles.radioInner} />}
      </View>

      <Text style={styles.label}>{`${label
        ?.slice(0, 1)
        .toUpperCase()}${label?.slice(1)}`}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },

  radioOuter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#999",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  radioOuterSelected: {
    borderColor: colors.primaryColor,
  },

  radioInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primaryColor,
  },

  label: {
    color: colors.primaryColor,
    fontFamily: fontFamily.medium,
    fontSize: fontSizes.f9,
  },
});

export default CustomRadioButton;
