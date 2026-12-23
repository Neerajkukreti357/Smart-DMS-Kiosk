import {
  Image,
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
import React, { useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  billingCheck,
  removeSpecialCharacterForNum,
  trimText,
} from "../../utils/validators";
import { height, width } from "../../themes/spacing";
import {
  setIsCampaign,
  setIsCard,
  setPaymentAamount,
  setPaymentDetail,
  setSlicePaymentMethod,
  setType,
} from "../../redux/slices/globalSlice";
import { useDispatch, useSelector } from "react-redux";

import CountryCodeDropDown from "../countryCode/inde";
import CustomButton from "../customButton";
import CustomInput from "../customInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import SelectionBox from "../selectionBox";
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import countryCode from "../../utils/countryCode.json";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { getCurrentRoute } from "../../navigations/navigationServices";
import { paymentModalVisible } from "../../helpers/commonFunctions";
import usePayment from "../../hooks/usePayment";

const { codes } = countryCode;
const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";
const FundRaiseModal = ({
  isVisible,
  message,
  onClose,
  onPress,
  paymentData,
  setIsVisible,
  email,
  isFromFundrasing = false,
}) => {
  const dispatch = useDispatch();
  const { primaryColor } = useSelector((state) => state.persist);
  const [commonState, setCommonState] = useState({
    paymentMethod: null,
    amount: "",
    selectedAmount: "",
    extraFee: true,
    phone: "",
    countryCode: "+1",
    isCountryCodeOpen: false,
    selectedFrequency: "oneTime",
    fullName: "",
    receiptOption: [],
  });
  const {
    amount,
    paymentMethod,
    selectedAmount,
    extraFee,
    phone,
    countryCode,
    isCountryCodeOpen,
    selectedFrequency,
    fullName,
    receiptOption,
  } = commonState;

  const { initializePaymentSheet } = usePayment();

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
        receiptOption: [],
      });
      setIsVisible(false);
    }
  };

  const handleDonate = () => {
    // Perform billing validation

    const isValid = billingCheck(
      fullName,
      email,
      phone,
      amount,
      selectedFrequency,
      paymentMethod,
      receiptOption
    );
    if (isValid) {
      ShowAlertMessage(isValid, popTypes.error);
    } else {
      const obj = {
        email: email,
        name: fullName,
        phone: phone,
        countryCode: countryCode,
        campaignId: paymentData?._id,
        isPledge: false,
        destinationAccount: paymentData?.destinationAccount,
        mailOption: receiptOption?.includes("email") ? true : false,
        smsOption: receiptOption?.includes("phone") ? true : false,
      };
      dispatch(setPaymentAamount(selectedAmount?.toFixed(2)));
      dispatch(setPaymentDetail(obj));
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

      // }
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
              Keyboard.dismiss();
              setCommonState({
                ...commonState,
                isCountryCodeOpen: false,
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
                // onChangeText={(text) => {
                //   let t = trimText(text);
                //   setCommonState({
                //     ...commonState,
                //     email: t,
                //   });
                // }}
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
                    selectedAmount:
                      paymentMethod?.status === "required" || extraFee
                        ? parseInt(t) +
                          parseInt(t) * (paymentMethod?.fee / 100 || 0)
                        : parseInt(t),
                  });
                }}
              />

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
                          (parseFloat(amount) * (paymentMethod?.fee || 0)) /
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
                                (parseFloat(amount) *
                                  (paymentMethod?.fee || 0)) /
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
                            selectedAmount:
                              paymentMethod?.status === "required" || extraFee
                                ? item + item * (paymentMethod?.fee / 100 || 0)
                                : item,
                          });
                        }}
                      />
                    );
                  })}
                </Pressable>
              </ScrollView>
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

              <SelectionBox
                text={"One-Time"}
                boxStyle={{ backgroundColor: primaryColor }}
                textStyle={{ color: colors.white }}
              />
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
              <Spacer height={height * 0.01} />

              <View style={styles.row}>
                {paymentData?.paymentMethods?.map((item, index) => {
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
              <Spacer height={height * 0.01} />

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
                title={`DONATE ${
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
          </TouchableWithoutFeedback>
        </KeyboardAwareScrollView>
      </TouchableOpacity>
    </Modal>
  );
};

export default FundRaiseModal;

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
