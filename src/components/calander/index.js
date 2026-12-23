import {
  Button,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";

import FastImage from "react-native-fast-image";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { getImageUrl } from "../../helpers/commonFunctions";
import { height } from "../../themes/spacing";
import moment from "moment";
import { useSelector } from "react-redux";

// Helper function to transform data
const transformData = (data) => {
  return data.reduce(
    (
      acc,
      { amount, image, date, isAvailable, _id, minimumAmount, receiveAmount }
    ) => {
      const formattedDate = new Date(date).toISOString().split("T")[0];
      acc[formattedDate] = acc[formattedDate] || {
        amount: 0,
        image,
        isAvailable,
        _id,
        minimumAmount,
        receiveAmount,
      };
      acc[formattedDate].amount += amount;
      return acc;
    },
    {}
  );
};

// Get the start and end dates from the data or use default dates
const getStartAndEndDate = (data) => {
  if (data?.length === 0) {
    const today = new Date();
    const startDate = new Date(today.getFullYear(), today.getMonth(), 1);
    const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return {
      startDate: [
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate(),
      ],
      endDate: [endDate.getFullYear(), endDate.getMonth(), endDate.getDate()],
    };
  }

  const dates = data?.map((item) => new Date(item?.date));
  const startDate = new Date(Math.min(...dates));
  const endDate = new Date(Math.max(...dates));
  return {
    startDate: [
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate(),
    ],
    endDate: [endDate.getFullYear(), endDate.getMonth(), endDate.getDate()],
  };
};

// Calendar component
const Calendar = ({ slot, getSlotId, allData }) => {
  const { primaryColor } = useSelector((state) => state.persist);

  const { startDate, endDate } = getStartAndEndDate(slot);
  const [currentDate, setCurrentDate] = useState(
    new Date(startDate[0], startDate[1], 1)
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [slots, setSlots] = useState({});
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    setSlots(transformData(slot));
  }, [slot]);

  const getDaysInMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const formatDate = (date) => date.toISOString().split("T")[0];
  const isDateInRange = (date) =>
    date >= new Date(startDate[0], startDate[1], 1) &&
    date <= new Date(endDate[0], endDate[1] + 1, 0);

  const deleteSlot = (dateKey) => {
    if (window.confirm("Are you sure you want to delete this slot?")) {
      setSlots((prev) => {
        const newSlots = { ...prev };
        delete newSlots[dateKey];
        return newSlots;
      });
    }
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + direction,
      1
    );
    setCurrentDate(newDate);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <View key={`empty-${i}`} style={{ width: "14%", height: 50 }} />
      );
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        day
      );
      const dateKey = formatDate(date);
      const isSelected = selectedDate && formatDate(selectedDate) === dateKey;
      const hasSlot = slots[dateKey];
      const isInRange = isDateInRange(date);

      // Determine background color and clickability based on isAvailable
      const backgroundColor = hasSlot
        ? slots[dateKey].isAvailable
          ? "#228B22" // Green for available slots
          : "#FF0000" // Red for unavailable slots
        : "#f0f0f0"; // Default background

      const isClickable = hasSlot && slots[dateKey].isAvailable;

      days.push(
        <TouchableOpacity
          key={dateKey}
          onPress={() => {
            if (isClickable) {
              getSlotId(slots[dateKey]);
              setSelectedDate(date);

              // setShowDetailsModal(true);
            }
          }}
          disabled={!isClickable} // Disable if not clickable
          style={{
            width: height * 0.08,
            height: height * 0.1,
            backgroundColor,
            borderWidth: height * 0.0015,
            borderColor:
              selectedDate?.toISOString() == date?.toISOString()
                ? primaryColor
                : "transparent",
            borderRadius: 8,
            marginBottom: height * 0.008,
            overflow: "hidden", // Ensure content doesn't overflow
          }}
        >
          {/* Day Number */}
          <Text
            style={{
              fontWeight: "bold",
              fontSize: fontSizes.f9,
              color: hasSlot ? "#fff" : "grey",
              alignSelf: "flex-start",
              marginLeft: height * 0.004,
            }}
          >
            {day}
          </Text>

          {/* Slot Data */}
          {hasSlot ? (
            <View
              style={{
                flex: 1,
                justifyContent: "space-between",
                // alignItems: "center",
                width: "100%", // Ensure content fits within the box
              }}
            >
              {/* Amount */}
              <Text
                style={{
                  fontSize: fontSizes.f10,
                  color: "#fff",
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                ${slots[dateKey].amount}
              </Text>

              <FastImage
                source={getImageUrl(slots[dateKey].image)}
                style={{
                  width: "100%",
                  height: height * 0.045,
                  // resizeMode: "contain",
                  // flex: 1,
                }}
                onError={(e) =>
                  console.log("Image failed to load", e.nativeEvent.error)
                }
              />
            </View>
          ) : (
            <>
              <View
                style={{
                  flex: 2,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: colors.white,
                    fontStyle: "italic",
                    fontSize: fontSizes.f8,
                  }}
                >
                  {/* No slot */}
                </Text>
              </View>
              <View style={{ flex: 1 }} />
            </>
          )}
        </TouchableOpacity>
      );
    }

    return days;
  };

  return (
    <View style={{ padding: 20 }}>
      <View style={{ marginBottom: 20 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: fontSizes.f11, fontWeight: "bold" }}>
            {moment(currentDate).format("MMMM YYYY")}
          </Text>
          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              onPress={() => navigateMonth(-1)}
              style={{ padding: 10 }}
            >
              <Text
                style={{ fontSize: fontSizes.f10, fontFamily: fontFamily.bold }}
              >
                ←
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigateMonth(1)}
              style={{ padding: 10 }}
            >
              <Text
                style={{ fontSize: fontSizes.f10, fontFamily: fontFamily.bold }}
              >
                →
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <Text
            key={day}
            style={{
              fontWeight: "bold",
              width: "14%",
              textAlign: "center",
              fontSize: fontSizes.f8,
            }}
          >
            {day}
          </Text>
        ))}
      </View>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "flex-start",
          marginTop: 30,
          gap: height * 0.001,
        }}
      >
        {renderCalendar()}
      </View>

      {showDetailsModal && selectedDate && (
        <Modal
          visible={showDetailsModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowDetailsModal(false)}
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
          >
            <View
              style={{
                backgroundColor: "#fff",
                padding: 20,
                width: "80%",
                borderRadius: 10,
              }}
            >
              <Text
                style={{ fontSize: 18, fontWeight: "bold", marginBottom: 15 }}
              >
                Details for {moment(selectedDate).format("YYYY-MM-DD")}
              </Text>
              {slots[formatDate(selectedDate)] ? (
                <View>
                  <Image
                    source={{ uri: slots[formatDate(selectedDate)].image }}
                    style={{ width: "100%", height: 200, marginBottom: 15 }}
                  />
                  <Text style={{ marginBottom: 10 }}>
                    Amount: ${slots[formatDate(selectedDate)].amount}
                  </Text>
                  <Button
                    title="Delete Slot"
                    onPress={() => {
                      deleteSlot(formatDate(selectedDate));
                      setShowDetailsModal(false);
                    }}
                  />
                </View>
              ) : (
                <Text>No slot added for this date</Text>
              )}
              <Button
                title="Close"
                onPress={() => setShowDetailsModal(false)}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default Calendar;
