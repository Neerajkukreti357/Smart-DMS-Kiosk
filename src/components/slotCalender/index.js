import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useMemo, useState } from "react";
import { height, width } from "../../themes/spacing";

import { Calendar } from "react-native-calendars";
import FastImage from "react-native-fast-image";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { getImageUrl } from "../../helpers/commonFunctions";

const SlotCalender = ({ slot, getSlotId }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const calendarRef = React.useRef();
  const [currentMonth, setCurrentMonth] = useState(firstDayOfMonth);

  const slotByDate = {};
  const monthSet = new Set();

  slot.forEach((item) => {
    const date = new Date(item.date);
    const dateKey = formatDateToLocal(item.date);
    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;
    monthSet.add(monthKey);

    slotByDate[dateKey] = {
      price: item.amount,
      image: getImageUrl(item.image),
      slotId: item._id,
      isAvailable: item?.isAvailable,
      minimumAmount: item?.minimumAmount,
      receiveAmount: item?.receiveAmount,
      amount: item?.amount,
    };
  });

  const allowedMonth = [...monthSet][0]; // Only show the first available month
  const [visibleMonth] = allowedMonth.split("-").map(Number); // e.g., 2025, 04

  const firstDayOfMonth = `${allowedMonth}-01`;
  const lastDayOfMonth = `${allowedMonth}-${new Date(
    visibleMonth,
    visibleMonth,
    0
  ).getDate()}`;

  function formatDateToLocal(isoString) {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const renderDay = (day) => {
    const dateKey = day.dateString;
    const custom = slotByDate[dateKey];
    const isSelected = selectedDate === dateKey;
    const hasSlot = !!custom;
    const isAvailable = custom?.isAvailable;

    // Only show days of the allowed month
    const dayMonth = `${day.year}-${String(day.month).padStart(2, "0")}`;
    if (dayMonth !== allowedMonth) {
      return <View style={styles.emptyDayContainer} />;
    }

    let backgroundColor = "white";

    if (hasSlot) {
      backgroundColor = isAvailable ? "green" : "red";
    }

    return (
      <TouchableOpacity
        disabled={!isAvailable}
        onPress={() => {
          setSelectedDate(dateKey);
          if (custom) {
            getSlotId(custom); // Pass the full slot item instead of just custom.slotId
          }
        }}
        style={{
          ...styles.dayContainer,
          backgroundColor: backgroundColor,
          opacity: hasSlot ? 1 : 0.3,
          borderColor: isSelected ? colors.primaryColor : "grey",
        }}
      >
        <Text
          style={{
            ...styles.dayText,
            color: hasSlot ? colors.white : colors.black,
          }}
        >
          {day.day}
        </Text>
        <View
          style={{ flex: 1, justifyContent: "space-between", width: "100%" }}
        >
          {custom?.price && (
            <Text style={styles.priceText}>${custom.price}</Text>
          )}
          {custom?.image && (
            <FastImage source={custom.image} style={styles.dayImage} />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const handleMonthChange = (monthsToAdd) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + monthsToAdd);

    const updated = `${newDate.getFullYear()}-${String(
      newDate.getMonth() + 1
    ).padStart(2, "0")}-01`;

    setCurrentMonth(updated);
  };

  const renderCustomHeader = (date) => {
    const month = date.toString("MMMM yyyy"); // e.g., "April 2025"
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.monthText}>{month}</Text>
        <View style={styles.arrowsContainer}>
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={appImages.back}
              style={{
                height: height * 0.01,
                width: height * 0.01,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={appImages.back}
              style={{
                height: height * 0.01,
                width: height * 0.01,
                transform: [{ rotate: "180deg" }],
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Calendar
        ref={calendarRef}
        current={firstDayOfMonth}
        minDate={firstDayOfMonth}
        maxDate={lastDayOfMonth}
        dayComponent={({ date }) => renderDay(date)}
        hideArrows={true}
        disableMonthChange={true}
        disableAllTouchEventsForDisabledDays={true}
        renderHeader={(date) => renderCustomHeader(date)}
        style={styles.calendar}
        theme={{
          textDayHeaderFontSize: 19,
          textDayFontFamily: fontFamily.bold,
        }}
      />
    </View>
  );
};

export default SlotCalender;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  calendar: {
    borderRadius: height * 0.01,
    // elevation: 2,
  },
  dayContainer: {
    width: height * 0.07,
    height: height * 0.08,
    borderWidth: height * 0.002,
    borderRadius: 4,
    marginBottom: height * 0.008,
    overflow: "hidden",
  },
  emptyDayContainer: {
    width: height * 0.04,
    height: height * 0.08,
  },
  dayText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSizes.f9,
    alignSelf: "flex-start",
    marginLeft: height * 0.004,
  },
  dayImage: {
    width: "100%",
    height: height * 0.035,
  },
  priceText: {
    fontSize: fontSizes.f10,
    color: "#fff",
    fontFamily: fontFamily.bold,

    textAlign: "center",
    color: colors.white,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // paddingHorizontal: 16,
    paddingVertical: 10,
    width: "100%",
  },
  monthText: {
    fontSize: fontSizes.f10,
    fontFamily: fontFamily.bold,

    color: colors.primaryColor,
  },
  arrowsContainer: {
    flexDirection: "row",
    gap: 20,
  },
});
