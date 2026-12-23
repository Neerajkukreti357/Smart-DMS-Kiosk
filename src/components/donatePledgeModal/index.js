import {
  Image,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  setIsCampaign,
  setIsCard,
  setPaymentAamount,
  setPaymentDetail,
  setSlicePaymentMethod,
  setType,
} from "../../redux/slices/globalSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import CountryCodeDropDown from "../countryCode/inde";
import CustomButton from "../customButton";
import CustomInput from "../customInput";
import InstallmentTable from "../installmentTable";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import SelectionBox from "../selectionBox";
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import countryCode from "../../utils/countryCode.json";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import moment from "moment";
import { paymentModalVisible } from "../../helpers/commonFunctions";
import { submitPledge } from "../../utils/validators";
import usePayment from "../../hooks/usePayment";

const { codes } = countryCode;
const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";
const DonatePledgeModal = ({
  isVisible,
  message,
  onClose,
  paymentData,
  setIsVisible,
  paymentMethodDetail,
  isFromFundrasing = false,
}) => {
  // console.log("paymentData======", paymentData);

  const { initializePaymentSheet } = usePayment();

  const dispatch = useDispatch();
  const { primaryColor } = useSelector((state) => state.persist);

  const [commonState, setCommonState] = useState({
    amount: "",
    extraFee: true,
    selectedAmount:
      paymentData?.pledgeType === "oneTime"
        ? paymentData?.pledgeDetail[0]?.amount
        : "",
    phone: "",
    countryCode: "+1",
    isCountryCodeOpen: false,
    selectedFrequency: "oneTime",
    fullName: "",
    showCalendar: false,
    date: "",
    oneTimeCalendar: false,
    paymentMethod: null,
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
    payList: [],
    receiptOption: [],
  });
  const {
    amount,
    selectedAmount,
    paymentMethod,
    phone,
    countryCode,
    isCountryCodeOpen,
    selectedFrequency,
    fullName,
    showCalendar,
    date,
    oneTimeCalendar,
    payments,
    payList,
    receiptOption,
    extraFee,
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
        payList: [],
        receiptOption: [],
        extraFee: true,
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
    if (paymentData?.pledgeType === "installments") {
      if (payList.length === 0) {
        ShowAlertMessage("Please select an installment.", popTypes.error);
        return;
      }
    }

    const isValid = submitPledge(paymentMethod, receiptOption);
    if (isValid) {
      ShowAlertMessage(isValid, popTypes.error);
    } else {
      const ids = payList?.map((item) => item._id) || [];
      const obj = {
        email: paymentData?.email,
        name: paymentData?.name,
        phone: paymentData?.phone,
        countryCode: paymentData?.countryCode,
        isAll: paymentData?.pledgeDetail?.length === payList?.length,
        pledgeId: paymentData?._id,
        campaignId: paymentData?.campaignId,
        isSubmit: true,
        frequency: "pledge",
        ids:
          paymentData?.pledgeType === "oneTime"
            ? [paymentData?.pledgeDetail[0]?._id]
            : ids,
        isPledge: true,
        mailOption: receiptOption?.includes("email") ? true : false,
        smsOption: receiptOption?.includes("phone") ? true : false,
        destinationAccount: paymentData?.destinationAccount,
      };

      dispatch(setPaymentAamount(selectedAmount?.toFixed(2)));
      dispatch(setPaymentDetail(obj));
      // dispatch(setType("slotwithDates"));
      dispatch(setType(isFromFundrasing ? null : "slotwithDates"));
      handleClose();

      if (paymentMethod?.method === "card") {
        paymentModalVisible(true);
        dispatch(setIsCampaign(true));
        dispatch(setIsCard(true));
      } else {
        initializePaymentSheet(
          orgName,
          selectedAmount?.toFixed(2),
          true,
          paymentData?.destinationAccount
        );
      }
      // managerApiCall(
      //   getCampaignIntent,
      //   payload,
      //   (res) => {
      //     ShowAlertMessage(res?.data?.message, popTypes.success);
      //   },
      //   () => {}
      // );

      // handleClose();
    }
  };

  useEffect(() => {
    if (paymentData?.pledgeType === "oneTime") {
      setCommonState({
        ...commonState,
        selectedAmount:
          paymentData?.pledgeType === "oneTime"
            ? paymentData?.pledgeDetail[0]?.amount
            : "",
        amount:
          paymentData?.pledgeType === "oneTime"
            ? paymentData?.pledgeDetail[0]?.amount
            : "",
      });
    }
  }, [paymentData]);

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
          <Pressable
            onPress={() => {
              Keyboard.dismiss();
              setCommonState({
                ...commonState,
                isCountryCodeOpen: false,
                showCalendar: false,
                oneTimeCalendar: false,
              });
            }}
          >
            <View
            // style={styles.modalContainer}
            >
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
                // placeholder={"Enter Full Name"}
                editable={false}
                value={paymentData?.name || "user"}
                // onChangeText={(text) => {
                //   let t = trimText(text);
                //   setCommonState({
                //     ...commonState,
                //     fullName: t,
                //   });
                // }}
              />
              <Spacer height={height * 0.01} />

              <CustomInput
                label={"Email Address"}
                // placeholder={"Enter Email Address"}
                editable={false}
                value={paymentData?.email}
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
                    disabled={true}
                    // data={paymentData?.countryCode}
                    // isOpen={isCountryCodeOpen}
                    // setSelected={(val) => {
                    //   setCommonState({
                    //     ...commonState,
                    //     countryCode: val?.dial_code,
                    //   });
                    // }}
                    // setIsOpen={(setIsCountryCodeOpen) => {
                    //   setCommonState((prev) => {
                    //     return {
                    //       ...prev,
                    //       isCountryCodeOpen: setIsCountryCodeOpen,
                    //     };
                    //   });
                    // }}
                    selected={paymentData?.countryCode}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <CustomInput
                    // maxLength={15}
                    // keyboardType={"numeric"}
                    // placeholder={"Enter Phone Number"}
                    value={paymentData?.phone}
                    editable={false}
                    // onChangeText={(text) => {
                    //   let t = removeSpecialCharacterForNum(text);
                    //   setCommonState({
                    //     ...commonState,
                    //     phone: t,
                    //   });
                    // }}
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
                {paymentData?.pledgeType === "oneTime" ? (
                  <SelectionBox
                    text={"One-Time"}
                    boxStyle={{
                      backgroundColor: primaryColor,
                    }}
                    textStyle={{
                      color: colors.white,
                    }}
                    // onPress={() => {
                    //   setCommonState({
                    //     ...commonState,
                    //     selectedFrequency: "oneTime",
                    //     showCalendar: false,
                    //     oneTimeCalendar: false,
                    //   });
                    // }}
                  />
                ) : (
                  <SelectionBox
                    text={"Installments"}
                    boxStyle={{
                      backgroundColor: primaryColor,
                    }}
                    textStyle={{
                      color: colors.white,
                    }}
                    // onPress={() => {
                    //   setCommonState({
                    //     ...commonState,
                    //     selectedFrequency: "installments",
                    //     showCalendar: false,
                    //     oneTimeCalendar: false,
                    //   });
                    // }}
                  />
                )}
              </View>

              {paymentData?.pledgeType === "oneTime" ? (
                <>
                  <Spacer height={height * 0.01} />

                  <CustomInput
                    label={"Amount"}
                    // maxLength={4}
                    // keyboardType={"numeric"}
                    // placeholder={"$"}
                    value={String(paymentData?.pledgeDetail[0]?.amount)}
                    editable={false}
                    // onChangeText={(text) => {
                    //   let t = removeSpecialCharacterForNum(text);
                    //   setCommonState({
                    //     ...commonState,
                    //     amount: t,
                    //     selectedAmount: parseInt(t),
                    //   });
                    // }}
                  />

                  <Spacer height={height * 0.01} />
                  {/* <ScrollView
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
                  <Spacer height={height * 0.01} /> */}

                  {/* <Pressable
                    onPress={() => {
                      setCommonState({
                        ...commonState,
                        oneTimeCalendar: !oneTimeCalendar,
                      });
                    }}
                  > */}
                  <CustomInput
                    label={"Date"}
                    value={moment(paymentData?.pledgeDetail[0]?.date).format(
                      "DD-MM-YYYY"
                    )}
                    editable={false}
                  />
                  {/* {oneTimeCalendar && (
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
                    )} */}
                  {/* </Pressable> */}
                </>
              ) : (
                <>
                  <Spacer height={height * 0.01} />

                  <InstallmentTable
                    isCreate={false}
                    // showCalendar={showCalendar}
                    // setShowCalendar={(val) => {
                    //   setCommonState({
                    //     ...commonState,
                    //     showCalendar: val,
                    //   });
                    // }}
                    payments={paymentData?.pledgeDetail}
                    payList={payList}
                    setPayList={(val) => {
                      const updatedSelectedAmount = val.reduce(
                        (total, payment) => {
                          return total + (payment?.amount || 0);
                        },
                        0
                      );

                      const finalAmount =
                        paymentMethod?.status === "required" || extraFee
                          ? updatedSelectedAmount +
                            updatedSelectedAmount *
                              (paymentMethod?.fee / 100 || 0)
                          : updatedSelectedAmount;

                      setCommonState({
                        ...commonState,
                        payList: val,
                        selectedAmount: finalAmount,
                        amount: updatedSelectedAmount,
                      });
                    }}
                  />
                </>
              )}
              <Spacer height={height * 0.01} />
              <Text
                style={{
                  ...styles.messageText,
                  color: primaryColor,
                  textAlign: "left",
                }}
              >
                Payment Method
              </Text>
              <Spacer height={height * 0.005} />
              <View style={styles.row}>
                {paymentMethodDetail?.map((item, index) => {
                  return (
                    <SelectionBox
                      key={index}
                      text={item?.method === "card" ? "Card" : "ACH"}
                      boxStyle={{
                        backgroundColor:
                          item?.method === paymentMethod?.method
                            ? primaryColor
                            : colors.white,
                      }}
                      textStyle={{
                        color:
                          item?.method === paymentMethod?.method
                            ? colors.white
                            : primaryColor,
                      }}
                      onPress={() => {
                        dispatch(setSlicePaymentMethod(item?.method));

                        setCommonState({
                          ...commonState,
                          paymentMethod: item,
                          selectedAmount:
                            parseInt(amount) +
                            parseInt(amount) * (item?.fee / 100 || 0),
                        });
                      }}
                    />
                  );
                })}
              </View>
              {paymentMethod?.status === "required" && (
                <Text
                  style={{
                    ...styles.messageText,
                    color: primaryColor,
                    textAlign: "left",
                  }}
                >
                  {paymentMethod?.text?.replace(
                    "{amount}",
                    amount
                      ? `$${(
                          (parseInt(amount) * (paymentMethod?.fee || 0)) /
                          100
                        ).toFixed(2)}`
                      : `${paymentMethod?.fee ?? 0}%`
                  )}
                </Text>
              )}

              {paymentMethod?.status === "optional" && (
                <>
                  <Pressable
                    onPress={() => {
                      // Toggle the extraFee state
                      setCommonState({
                        ...commonState,
                        extraFee: !extraFee,
                        selectedAmount: !extraFee
                          ? parseInt(amount) +
                            parseInt(amount) * (paymentMethod?.fee / 100)
                          : parseInt(amount),
                      });
                    }}
                    style={styles.row}
                  >
                    <Image
                      tintColor={primaryColor}
                      source={
                        extraFee
                          ? appImages.checkBoxFill
                          : appImages.checkBoxEmpty
                      }
                      style={styles.img}
                    />
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          ...styles.messageText,
                          color: primaryColor,
                          textAlign: "left",
                        }}
                      >
                        {paymentMethod?.text?.replace(
                          "{amount}",
                          amount
                            ? `$${(
                                (parseInt(amount) * (paymentMethod?.fee || 0)) /
                                100
                              ).toFixed(2)}`
                            : `${paymentMethod?.fee ?? 0}%`
                        )}
                      </Text>
                    </View>
                  </Pressable>
                </>
              )}

              <Spacer height={height * 0.01} />
              <Text
                style={{
                  ...styles.messageText,
                  color: primaryColor,
                  textAlign: "left",
                }}
              >
                Receipt Option
              </Text>
              <Spacer height={height * 0.005} />
              <View style={styles.row}>
                <Pressable
                  onPress={() => {
                    setCommonState((prev) => ({
                      ...prev,
                      receiptOption: prev.receiptOption.includes("phone")
                        ? prev.receiptOption.filter((item) => item !== "phone")
                        : [...prev.receiptOption, "phone"],
                    }));
                  }}
                  style={styles.row}
                >
                  <Image
                    tintColor={primaryColor}
                    source={
                      receiptOption?.includes("phone")
                        ? appImages.checkBoxFill
                        : appImages.checkBoxEmpty
                    }
                    style={styles.img}
                  />

                  <Text
                    style={{
                      ...styles.messageText,
                      color: primaryColor,
                    }}
                  >
                    SMS
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setCommonState((prev) => ({
                      ...prev,
                      receiptOption: prev.receiptOption.includes("email")
                        ? prev.receiptOption.filter((item) => item !== "email")
                        : [...prev.receiptOption, "email"],
                    }));
                  }}
                  style={styles.row}
                >
                  <Image
                    tintColor={primaryColor}
                    source={
                      receiptOption?.includes("email")
                        ? appImages.checkBoxFill
                        : appImages.checkBoxEmpty
                    }
                    style={styles.img}
                  />

                  <Text
                    style={{
                      ...styles.messageText,
                      color: primaryColor,
                    }}
                  >
                    Email
                  </Text>
                </Pressable>
              </View>

              <Spacer height={height * 0.03} />
              <CustomButton
                theme={primaryColor}
                title={`SUBMIT ${
                  selectedAmount
                    ? selectedAmount % 1 === 0
                      ? `$${parseInt(selectedAmount)}`
                      : `$${selectedAmount?.toFixed(2)}`
                    : ""
                }`}
                onPress={handleDonate}
                buttonStyle={{ alignSelf: "center" }}
              />
              <Spacer height={height * 0.03} />
            </View>
          </Pressable>
        </KeyboardAwareScrollView>
      </TouchableOpacity>
    </Modal>
  );
};

export default DonatePledgeModal;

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
