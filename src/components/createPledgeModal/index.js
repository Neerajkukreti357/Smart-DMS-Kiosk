import {
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  pledgeCheck,
  removeSpecialCharacterForNum,
  trimText,
} from "../../utils/validators";
import { useDispatch, useSelector } from "react-redux";

import { Calendar } from "react-native-calendars";
import CountryCodeDropDown from "../countryCode/inde";
import CustomButton from "../customButton";
import CustomInput from "../customInput";
import InstallmentTable from "../installmentTable";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import SelectionBox from "../selectionBox";
import Spacer from "../spacer";
import { colors } from "../../themes/colors";
import countryCode from "../../utils/countryCode.json";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import moment from "moment";
import { useCreateCampaignIntentMutation } from "../../redux/services/auth";
import { useState } from "react";

const { codes } = countryCode;
const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";
const CreatePledgeModal = ({
  isVisible,
  message,
  onClose,
  onPress,
  paymentData,
  setIsVisible,
  email,
}) => {
  const [getCampaignIntent] = useCreateCampaignIntentMutation();

  const dispatch = useDispatch();
  const { primaryColor } = useSelector((state) => state.persist);
  //   const [payments, setPayments] = useState([
  //     {
  //       paymentNumber: "1",
  //       paymentAmount: "100",
  //       scheduleDate: "2025-04-01",
  //       paymentDate: "2025-04-02",
  //       paid: "Yes",
  //     },
  //     {
  //       paymentNumber: "2",
  //       paymentAmount: "150",
  //       scheduleDate: "2025-05-01",
  //       paymentDate: "2025-05-02",
  //       paid: "No",
  //     },
  //   ]);
  const [commonState, setCommonState] = useState({
    amount: "",
    selectedAmount: "",
    phone: "",
    countryCode: "+1",
    isCountryCodeOpen: false,
    selectedFrequency: "oneTime",
    fullName: "",
    showCalendar: false,
    date: "",
    oneTimeCalendar: false,
    payments: [
      {
        amount: "",
        date: "",
      },
      {
        amount: "",
        date: "",
      },
    ],
  });
  const {
    amount,
    selectedAmount,
    phone,
    countryCode,
    isCountryCodeOpen,
    selectedFrequency,
    fullName,
    showCalendar,
    date,
    oneTimeCalendar,
    payments,
  } = commonState;

  const handleClose = () => {
    if (Keyboard?.isVisible()) {
      Keyboard.dismiss();
    } else {
      setCommonState({
        ...commonState,
        selectedAmount: "",
        amount: "",
        paymentMethod: null,
        extraFee: true,
        phone: "",
        countryCode: "+1",
        isCountryCodeOpen: false,
        selectedFrequency: "oneTime",
        fullName: "",
        email: "",
        showCalendar: false,
        oneTimeCalendar: false,
        date: "",
        payments: [
          {
            amount: "",
            date: "",
          },
          {
            amount: "",
            date: "",
          },
        ],
      });
      setIsVisible(false);
    }
  };

  const handleDateChange = (date) => {
    setCommonState((prevState) => ({
      ...prevState,
      oneTimeCalendar: false,
      date: date,
    }));
  };
  const handleDonate = () => {
    // Perform billing validation
    if (selectedFrequency === "installments") {
      const hasEmptyAmount = payments.some((item) => item.amount === "");
      const hasEmptyDate = payments.some((item) => item.date === "");
      const hasZeroAmount = payments.some((item) => Number(item?.amount) === 0);

      if (hasEmptyAmount) {
        ShowAlertMessage(
          "Please enter amount for all the installments.",
          popTypes.error
        );
        return;
      }

      if (hasEmptyDate) {
        ShowAlertMessage(
          "Please select date for all the installments.",
          popTypes.error
        );
        return;
      }
      if (hasZeroAmount) {
        ShowAlertMessage(
          "Amount must be greater than 0 for all installments.",
          popTypes.error
        );
        return;
      }
    }

    if (selectedFrequency === "oneTime") {
      if (!amount) {
        ShowAlertMessage("Please enter or select an amount.", popTypes.error);
        return;
      }
      if (amount === 0) {
        ShowAlertMessage("Amount should be greater than 0.", popTypes.error);

        return;
      }
      if (!date) {
        ShowAlertMessage("Please select date.", popTypes.error);

        return;
      }
    }

    const isValid = pledgeCheck(fullName, email, phone, amount, date);
    if (isValid) {
      ShowAlertMessage(isValid, popTypes.error);
    } else {
      const newPayments = payments.map((item) => ({
        ...item,
        date: moment(item?.date + "T00:00:00.000+00:00").toISOString(),
      }));

      const payload = {
        email: email,
        countryCode: countryCode,
        phone: phone,
        campaignId: paymentData?._id,
        pledgeDetail:
          selectedFrequency === "oneTime"
            ? [
                {
                  date: moment(date + "T00:00:00.000+00:00").toISOString(),
                  amount: amount,
                },
              ]
            : newPayments,
        pledgeType: selectedFrequency,
        frequency: "pledge",
        name: fullName,
      };
      managerApiCall(
        getCampaignIntent,
        payload,
        (res) => {
          ShowAlertMessage(res?.data?.message, popTypes.success);
        },
        () => {}
      );

      handleClose();
    }
  };
  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={isVisible}
      onRequestClose={onClose}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          handleClose();
        }}
        style={styles.modalOverlay}
      >
        <KeyboardAwareScrollView
          style={[
            styles.modalContainer,
            { alignSelf: "center", marginVertical: height * 0.05 },
          ]}
          contentContainerStyle={{ flexGrow: 1 }}
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
        >
          <TouchableWithoutFeedback
            onPress={() => {
              // Keyboard.dismiss();
              setCommonState({
                ...commonState,
                isCountryCodeOpen: false,
                showCalendar: false,
                oneTimeCalendar: false,
              });
            }}
          >
            <View>
              <Text
                style={{
                  ...styles.messageText,
                  color: primaryColor,
                }}
              >
                {message}
              </Text>
              <Spacer height={height * 0.01} />

              <CustomInput
                label={"Full Name"}
                placeholder={"Enter Full Name"}
                value={fullName}
                onChangeText={(text) => {
                  let t = trimText(text);
                  setCommonState({
                    ...commonState,
                    fullName: t,
                  });
                }}
              />
              <Spacer height={height * 0.01} />

              <CustomInput
                label={"Email Address"}
                placeholder={"Enter Email Address"}
                editable={false}
                value={email}
              />
              <Spacer height={height * 0.01} />
              <Text
                style={[
                  styles.messageText,
                  {
                    color: primaryColor,
                    textAlign: "left",
                    fontSize: fontSizes.f9,
                  },
                ]}
              >
                Phone Number
              </Text>
              <Spacer height={height * 0.005} />

              <View style={{ ...styles.row, alignItems: "flex-end" }}>
                <View style={{ flex: 0.3 }}>
                  <CountryCodeDropDown
                    data={codes}
                    isOpen={isCountryCodeOpen}
                    setSelected={(val) => {
                      setCommonState({
                        ...commonState,
                        countryCode: val?.dial_code,
                      });
                    }}
                    setIsOpen={(setIsCountryCodeOpen) => {
                      setCommonState((prev) => {
                        return {
                          ...prev,
                          isCountryCodeOpen: setIsCountryCodeOpen,
                        };
                      });
                    }}
                    selected={countryCode}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <CustomInput
                    maxLength={15}
                    keyboardType={"numeric"}
                    placeholder={"Enter Phone Number"}
                    value={phone}
                    onChangeText={(text) => {
                      let t = removeSpecialCharacterForNum(text);
                      setCommonState({
                        ...commonState,
                        phone: t,
                      });
                    }}
                  />
                </View>
              </View>
              <Spacer height={height * 0.01} />

              <Text
                style={{
                  ...styles.messageText,
                  color: primaryColor,
                  textAlign: "left",
                }}
              >
                Payment Frequency
              </Text>
              <Spacer height={height * 0.005} />

              <View style={styles.row}>
                <SelectionBox
                  text={"One-Time"}
                  boxStyle={{
                    backgroundColor:
                      selectedFrequency === "oneTime"
                        ? primaryColor
                        : colors.white,
                  }}
                  textStyle={{
                    color:
                      selectedFrequency === "oneTime"
                        ? colors.white
                        : primaryColor,
                  }}
                  onPress={() => {
                    setCommonState({
                      ...commonState,
                      selectedFrequency: "oneTime",
                      showCalendar: false,
                      oneTimeCalendar: false,
                    });
                  }}
                />
                <SelectionBox
                  text={"Installments"}
                  boxStyle={{
                    backgroundColor:
                      selectedFrequency === "installments"
                        ? primaryColor
                        : colors.white,
                  }}
                  textStyle={{
                    color:
                      selectedFrequency === "installments"
                        ? colors.white
                        : primaryColor,
                  }}
                  onPress={() => {
                    setCommonState({
                      ...commonState,
                      selectedFrequency: "installments",
                      showCalendar: false,
                      oneTimeCalendar: false,
                    });
                  }}
                />
              </View>

              {selectedFrequency === "oneTime" ? (
                <>
                  <Spacer height={height * 0.01} />

                  <CustomInput
                    label={"Enter or select an amount"}
                    maxLength={4}
                    keyboardType={"numeric"}
                    placeholder={"$"}
                    value={String(amount)}
                    onChangeText={(text) => {
                      let t = removeSpecialCharacterForNum(text);
                      setCommonState({
                        ...commonState,
                        amount: t,
                        selectedAmount: parseInt(t),
                      });
                    }}
                  />

                  <Spacer height={height * 0.01} />
                  <ScrollView
                    nestedScrollEnabled
                    style={{ maxHeight: height * 0.1 }}
                    showsVerticalScrollIndicator={false}
                  >
                    <Pressable
                      style={{
                        flexWrap: "wrap",
                        flexDirection: "row",
                        gap: height * 0.01,
                      }}
                    >
                      {paymentData?.quickDonations?.map((item, index) => {
                        return (
                          <SelectionBox
                            key={index}
                            text={`$${item}`}
                            boxStyle={{
                              backgroundColor:
                                parseInt(amount) === item
                                  ? primaryColor
                                  : colors.white,
                            }}
                            textStyle={{
                              color:
                                parseInt(amount) === item
                                  ? colors.white
                                  : primaryColor,
                            }}
                            onPress={() => {
                              setCommonState({
                                ...commonState,
                                amount: item,
                                selectedAmount: item,
                              });
                            }}
                          />
                        );
                      })}
                    </Pressable>
                  </ScrollView>
                  <Spacer height={height * 0.01} />

                  <Pressable
                    onPress={() => {
                      setCommonState({
                        ...commonState,
                        oneTimeCalendar: !oneTimeCalendar,
                      });
                    }}
                  >
                    <CustomInput
                      label={"Date"}
                      placeholder={"Select Date"}
                      value={date}
                      editable={false}
                      inputStyle={{
                        borderColor: primaryColor,
                        color: primaryColor,
                        backgroundColor: colors.white,
                      }}
                    />
                    {oneTimeCalendar && (
                      <Pressable>
                        <Calendar
                          minDate={new Date().toISOString().split("T")[0]}
                          markedDates={{
                            [date]: {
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
                  </Pressable>
                </>
              ) : (
                <>
                  <Spacer height={height * 0.01} />

                  <InstallmentTable
                    isCreate={true}
                    showCalendar={showCalendar}
                    setShowCalendar={(val) => {
                      setCommonState({
                        ...commonState,
                        showCalendar: val,
                      });
                    }}
                    payments={payments}
                    setPayments={(val) => {
                      setCommonState({
                        ...commonState,
                        payments: val,
                      });
                    }}
                  />
                </>
              )}

              <Spacer height={height * 0.03} />
              <CustomButton
                theme={primaryColor}
                title={`CREATE`}
                onPress={handleDonate}
                buttonStyle={{ alignSelf: "center" }}
              />
              <Spacer height={height * 0.03} />
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAwareScrollView>
      </TouchableOpacity>
    </Modal>
  );
};

export default CreatePledgeModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  modalContainer: {
    backgroundColor: "white",
    padding: height * 0.01,
    borderRadius: height * 0.01,
    // height: height * 0.4,
    width: height * 0.35,
    // alignItems: "center",
  },
  messageText: {
    fontSize: fontSizes.f8,
    textAlign: "center",
    fontFamily: fontFamily.medium,
  },
  row: {
    flexDirection: "row",
    gap: height * 0.01,
    alignItems: "center",
  },
  img: {
    width: height * 0.02,
    height: height * 0.02,
    borderRadius: 10,
  },
});
