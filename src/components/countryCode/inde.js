import {
  FlatList,
  Image,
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

const CountryCodeDropDown = ({
  data = [],
  selected,
  setSelected,
  isOpen,
  setIsOpen,
  disabled = false,
  dropdownContainerStyle = {},
}) => {
  const { primaryColor } = useSelector((state) => state.persist);
  const handleSelect = (item) => {
    setSelected(item);
    setIsOpen(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        disabled={disabled}
        style={{
          ...styles.dropdownButton,
          borderColor: disabled ? colors.grey : primaryColor,
          backgroundColor: disabled ? colors.grey : colors.white,
        }}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text
          style={{
            ...styles.selectedText,
            color: disabled ? colors.lighBlack : primaryColor,
          }}
        >
          {selected?.dial_code || selected}
        </Text>
        <Image
          tintColor={disabled ? colors.lighBlack : primaryColor}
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
          style={[
            {
              ...styles.dropdownList,
              borderColor: primaryColor,
            },
            dropdownContainerStyle,
          ]}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                ...styles.dropdownItem,
                backgroundColor:
                  selected?.dial_code === item?.dial_code
                    ? primaryColor
                    : "#fff",
              }}
              onPress={() => handleSelect(item)}
            >
              <Text
                style={{
                  ...styles.itemText,
                  color:
                    selected?.dial_code === item?.dial_code
                      ? colors.white
                      : primaryColor,
                }}
              >
                {item?.dial_code}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default CountryCodeDropDown;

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
    maxHeight: height * 0.15,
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
