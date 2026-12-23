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

const RecurringDropDown = ({
  data = [],
  selected,
  setSelected,
  isOpen,
  setIsOpen,
  type = "weekly",
}) => {
  const { primaryColor } = useSelector((state) => state.persist);

  const weekDay = {
    Mon: "Monday",
    Tue: "Tuesday",
    Wed: "Wednesday",
    Thu: "Thursday",
    Fri: "Friday",
    Sat: "Saturday",
    Sun: "Sunday",
  };

  const getOrdinal = (n) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  const handleSelect = (item) => {
    let selectdValue =
      type === "weekly"
        ? `Recurring weekly on ${weekDay?.[item]}`
        : `Recurring on ${getOrdinal(item)} of every month`;
    let newItem = {
      label: selectdValue,
      value: item,
    };
    setSelected(newItem);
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
          {selected?.label || "Select A Billing Date"}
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
                backgroundColor:
                  selected?.value === item ? primaryColor : "#fff",
              }}
              onPress={() => handleSelect(item)}
            >
              <Text
                style={{
                  ...styles.itemText,
                  color: selected?.value === item ? colors.white : primaryColor,
                }}
              >
                {type === "weekly"
                  ? `Recurring weekly on ${weekDay?.[item]}`
                  : `Recurring on ${getOrdinal(item)} of every month`}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default RecurringDropDown;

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
