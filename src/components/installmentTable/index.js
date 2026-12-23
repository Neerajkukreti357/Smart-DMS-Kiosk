import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useState } from "react";
import { height, width } from "../../themes/spacing";

import { Calendar } from "react-native-calendars"; // Import the calendar component
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { convertToISOString } from "../../helpers/commonFunctions";
import fontSizes from "../../themes/fontSizes";
import moment from "moment";
import { removeSpecialCharacterForNum } from "../../utils/validators";
import { useSelector } from "react-redux";

const InstallmentTable = ({
  isCreate,
  showCalendar,
  setShowCalendar,
  payments,
  setPayments,
  payList,
  setPayList,
}) => {
  const { primaryColor } = useSelector((state) => state.persist);

  const [selectedDateIndex, setSelectedDateIndex] = useState(null);

  const handlePaymentChange = (index, value) => {
    const updatedPayments = [...payments];
    updatedPayments[index].amount = value;
    setPayments(updatedPayments);
  };

  const handleDateChange = (date) => {
    const updatedPayments = [...payments];
    updatedPayments[selectedDateIndex].date = date;
    setPayments(updatedPayments);
    setShowCalendar(false); // Hide calendar after selecting the date
  };

  const openCalendar = (index) => {
    if (selectedDateIndex === index) {
      setShowCalendar(!showCalendar); // If same item clicked, close calendar
    } else {
      setSelectedDateIndex(index);
      setShowCalendar(true); // Show calendar for new item
    }
  };

  const addRow = () => {
    if (payments?.length >= 10) return; // prevent adding more than 10 rows
    const newPayment = {
      amount: "",
      date: "",
    };
    setPayments([...payments, newPayment]);
  };
  const removeRow = (index) => {
    const updatedPayments = payments?.filter((_, i) => i !== index);

    setPayments(updatedPayments);
  };

  const handlePressOutsideCalendar = () => {
    setShowCalendar(false); // Close calendar when pressing outside
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Wrap the ScrollView inside a TouchableWithoutFeedback to close calendar on press outside */}

      <View style={{ flex: 1 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Pressable style={styles.table}>
            <View style={styles.row}>
              <Text style={[styles.header, { color: primaryColor }]}>
                Number
              </Text>
              <Text style={[styles.header, { color: primaryColor }]}>
                Amount
              </Text>
              <Text style={[styles.header, { color: primaryColor }]}>
                Schedule Date
              </Text>
              {!isCreate && (
                <Text style={[styles.header, { color: primaryColor }]}>
                  Payment Date
                </Text>
              )}
            </View>
            {payments?.map((payment, index) => (
              <View key={index} style={styles.row}>
                <Text style={[styles.cell, { color: primaryColor }]}>
                  {index + 1}
                </Text>

                <TextInput
                  maxLength={4}
                  placeholder="$"
                  editable={isCreate}
                  value={String(payment?.amount)}
                  onChangeText={(text) => {
                    let t = removeSpecialCharacterForNum(text);
                    handlePaymentChange(index, t);
                  }}
                  style={[
                    styles.inputStyle,
                    {
                      color: isCreate ? primaryColor : colors.lighBlack,
                      backgroundColor: isCreate ? colors.white : colors.grey,
                    },
                  ]}
                  keyboardType="numeric"
                />

                <TouchableOpacity
                  disabled={!isCreate}
                  style={[
                    styles.dateStyle,
                    {
                      backgroundColor: isCreate ? colors.white : colors.grey,
                    },
                  ]}
                  onPress={() => openCalendar(index)}
                >
                  <Text
                    style={{
                      ...styles.cell,
                      width: null,
                      color: isCreate ? primaryColor : colors.lighBlack,
                    }}
                  >
                    {/* {payment?.date} */}
                    {payment?.date
                      ? moment(payment?.date).format("DD-MM-YYYY")
                      : ""}
                  </Text>
                  <Image
                    resizeMode="contain"
                    tintColor={isCreate ? primaryColor : colors.lighBlack}
                    style={{
                      height: height * 0.015,
                      width: height * 0.015,
                      alignSelf: "center",
                    }}
                    source={appImages.calander}
                  />
                </TouchableOpacity>

                {!isCreate && (
                  <>
                    <TouchableOpacity
                      disabled={!isCreate}
                      style={[
                        styles.dateStyle,
                        {
                          backgroundColor: isCreate
                            ? colors.white
                            : colors.grey,
                        },
                      ]}
                      onPress={() => openCalendar(index)}
                    >
                      <Text
                        style={{
                          ...styles.cell,
                          width: null,
                          color: isCreate ? primaryColor : colors.lighBlack,
                        }}
                      >
                        {/* {payment?.date} */}
                        {payment?.paymentDate
                          ? moment(payment?.paymentDate).format("DD-MM-YYYY")
                          : "N/A"}
                      </Text>
                      <Image
                        resizeMode="contain"
                        tintColor={isCreate ? primaryColor : colors.lighBlack}
                        style={{
                          height: height * 0.015,
                          width: height * 0.015,
                          alignSelf: "center",
                        }}
                        source={appImages.calander}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      disabled={payment?.paymentDate ? true : false}
                      onPress={() => {
                        const isAlreadyPaid = payList.some(
                          (item) => item._id === payment._id
                        );
                        if (isAlreadyPaid) {
                          setPayList(
                            payList.filter((item) => item._id !== payment._id)
                          );
                        } else {
                          setPayList([...payList, payment]);
                        }
                      }}
                    >
                      {payment?.paymentDate ? (
                        <Image
                          resizeMode="contain"
                          tintColor={colors.lighBlack}
                          style={{
                            height: height * 0.02,
                            width: height * 0.13,
                            alignSelf: "center",
                          }}
                          source={appImages.checkBoxFill}
                        />
                      ) : (
                        <Image
                          resizeMode="contain"
                          tintColor={primaryColor}
                          style={{
                            height: height * 0.02,
                            width: height * 0.13,
                            alignSelf: "center",
                          }}
                          source={
                            payList.some((item) => item._id === payment._id)
                              ? appImages.checkBoxFill
                              : appImages.checkBoxEmpty
                          }
                        />
                      )}
                    </TouchableOpacity>
                  </>
                )}

                {isCreate && payments?.length > 1 && (
                  <TouchableOpacity
                    onPress={() => removeRow(index)}
                    style={styles.removeButton}
                  >
                    <Text style={styles.addRowButtonText}>Remove</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </Pressable>
        </ScrollView>

        {/* Show calendar only if openCalendar() was called */}
        {showCalendar && (
          <Pressable>
            <Calendar
              minDate={new Date().toISOString().split("T")[0]}
              markedDates={{
                [payments[selectedDateIndex].date]: {
                  selected: true,
                  selectedColor: primaryColor,
                },
              }}
              onDayPress={(day) => {
                handleDateChange(day.dateString);
              }} // Use the date string returned by the calendar
            />
          </Pressable>
        )}
      </View>

      {/* Add Row Button outside ScrollView */}
      <Spacer height={height * 0.01} />
      {isCreate && (
        <TouchableOpacity
          onPress={addRow}
          style={[
            styles.addRowButton,
            payments?.length >= 10 && { backgroundColor: "#ccc" },
          ]}
          disabled={payments?.length >= 10}
        >
          <Text style={styles.addRowButtonText}>{"Add Row"}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  table: {
    borderWidth: height * 0.0005,
    borderColor: colors.primaryColor,
    borderRadius: height * 0.005,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    padding: height * 0.005,
    borderWidth: height * 0.0005,
    borderColor: "#ddd",
    gap: height * 0.01,
    alignItems: "center",
  },
  header: {
    fontWeight: "bold",
    width: height * 0.13,
    textAlign: "center",
    fontSize: fontSizes.f8,
  },
  cell: {
    width: height * 0.13,
    textAlign: "center",
    fontSize: fontSizes.f6,
  },
  dateStyle: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: height * 0.0005,
    borderRadius: height * 0.005,
    justifyContent: "space-between",
    // height: 40,
    paddingHorizontal: height * 0.005,
    width: height * 0.13,
    paddingVertical: height * 0.005,
  },
  addRowButton: {
    backgroundColor: colors.primaryColor,
    padding: height * 0.005,
    borderRadius: height * 0.005,
    borderRadius: height * 0.005,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  addRowButtonText: {
    color: "#fff",
    fontSize: fontSizes.f6,
  },
  removeButton: {
    backgroundColor: colors.primaryColor,
    padding: height * 0.005,
    borderRadius: height * 0.005,
    borderRadius: height * 0.005,
  },
  inputStyle: {
    borderWidth: height * 0.0005,
    borderRadius: height * 0.005,
    textAlign: "left",
    justifyContent: "center",
    textAlignVertical: "center",
    width: height * 0.13,
    fontSize: fontSizes.f6,
    paddingVertical: height * 0.005,
    paddingHorizontal: height * 0.005,
  },
});

export default InstallmentTable;
