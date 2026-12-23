import { StyleSheet, Text, TextInput, View } from "react-native";

import React, { forwardRef } from "react";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import { useSelector } from "react-redux";

const CustomInput = forwardRef(
  (
    {
      label,
      value,
      onChangeText,
      placeholder,
      secureTextEntry,
      keyboardType,
      maxLength,
      onCrossPress,
      isCross = false,
      inputStyle,
      editable = true,
      isMandatory = false,
      onSubmitEditing = () => {},
      returnKeyType = "done",
    },
    ref
  ) => {
    const { primaryColor } = useSelector((state) => state.persist);
    return (
      <View style={{ ...styles.container }}>
        {label && (
          <Text style={{ ...styles.label, color: primaryColor }}>
            {label}
            {isMandatory && <Text style={{ color: "red" }}>*</Text>}
          </Text>
        )}

        <TextInput
          ref={ref}
          editable={editable}
          style={{
            ...styles.input,
            borderColor: editable ? primaryColor : colors.grey,
            color: editable ? primaryColor : colors.lighBlack,
            backgroundColor: editable ? colors.white : colors.grey,
            ...inputStyle,
          }}
          value={value}
          maxLength={maxLength}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={secureTextEntry}
          placeholderTextColor="#aaa"
          keyboardType={keyboardType}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
        />
      </View>
    );
  }
);

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    // marginVertical: 10,
    zIndex: 1,
  },
  label: {
    fontSize: fontSizes.f9,
    marginBottom: height * 0.005,
    fontFamily: fontFamily.medium,
  },
  input: {
    borderWidth: height * 0.0012,
    borderRadius: height * 0.007,
    padding: height * 0.01,
    fontSize: fontSizes.f8,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },
});
