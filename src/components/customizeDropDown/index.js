import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";

import FastImage from "react-native-fast-image";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import { useSelector } from "react-redux";

const CustomizeDropDown = ({
  data = [],
  selected,
  setSelected,
  isOpen,
  setIsOpen,
  type = "weekly",
  label = "Select Recurring",
}) => {
  const { primaryColor } = useSelector((state) => state.persist);

  const handleSelect = (item) => {
    setSelected(item);
    setIsOpen(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{
          ...styles.dropdownButton,
          borderColor: primaryColor,
        }}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text
          style={{
            ...styles.selectedText,
            color: primaryColor,
          }}
        >
          {selected || label}
        </Text>
        <FastImage
          resizeMode="contain"
          style={{
            ...styles.img,
            transform: [{ rotate: isOpen ? "90deg" : "-90deg" }],
          }}
          source={appImages.back}
        />
      </TouchableOpacity>
      {isOpen && (
        <FlatList
          nestedScrollEnabled
          data={data}
          keyExtractor={(item, index) => index.toString()}
          style={{
            ...styles.dropdownList,
            borderColor: primaryColor,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                ...styles.dropdownItem,
                backgroundColor: selected === item ? primaryColor : "#fff",
              }}
              onPress={() => handleSelect(item)}
            >
              <Text
                style={{
                  ...styles.itemText,
                  color: selected === item ? colors.white : primaryColor,
                }}
              >
                {item?.value}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default CustomizeDropDown;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  dropdownButton: {
    padding: height * 0.01,
    borderWidth: height * 0.0012,
    borderRadius: height * 0.007,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedText: {
    fontSize: fontSizes.f8,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },
  dropdownList: {
    position: "absolute",
    maxHeight: height * 0.2,
    backgroundColor: "#fff",
    borderRadius: height * 0.007,
    borderWidth: height * 0.0012,
    elevation: 3,
    width: "100%",
    zIndex: 9999,
    top: height * 0.038,
  },
  dropdownItem: {
    padding: height * 0.01,
    borderBottomWidth: height * 0.0012,
    borderBottomColor: "#eee",
    marginHorizontal: height * 0.01,
    borderRadius: height * 0.007,
  },
  itemText: {
    fontSize: fontSizes.f6,
    fontFamily: fontFamily.regular,
    includeFontPadding: false,
  },
  img: {
    height: height * 0.01,
    width: height * 0.01,
  },
});
