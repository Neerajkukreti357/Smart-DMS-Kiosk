import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  removeSpecialCharacterForNum,
  trimText,
  validateEmail,
} from "../../utils/validators";
import {
  setIsCard,
  setLastDestinationAccount,
  setPaymentAamount,
  setPaymentDetail,
  setType,
} from "../../redux/slices/globalSlice";
import { useDispatch, useSelector } from "react-redux";

import CustomButton from "../customButton";
import CustomInput from "../customInput";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import {
  paymentModalVisible,
  setApiLoaderOff,
  setApiLoaderOn,
} from "../../helpers/commonFunctions";
import { useStripeTerminal } from "@stripe/stripe-terminal-react-native";

const MakeADonation = ({ buttonStyle, titleStyle, mainContainer }) => {
  const dispatch = useDispatch();
  const { paymentDetail, lastDestinationAccount } = useSelector(
    (state) => state?.global,
  );
  const machineLabel = envConfig.MACHINE_LABEL;

  const { primaryColor, kiosk } = useSelector((state) => state.persist);
  const [selected, setSelected] = useState(kiosk?.minAmount);
  const [selectedAmount, setSelectedAmount] = useState(selected);
  const [email, setEmail] = useState("");

  const [extraFee, setExtraFee] = useState(true);
  const [needReceipt, setNeedReceipt] = useState(false);

  const {
    disconnectReader,
    discoverReaders,
    clearCachedCredentials,
    isInitialized,
  } = useStripeTerminal();

  const isPaymentDetailReset = paymentDetail == null;

  const feeType =
    kiosk?.kioskPaymentMethods?.length > 1
      ? kiosk?.kioskPaymentMethods.find((item) => item?.paymentMethod == "Card")
      : kiosk?.kioskPaymentMethods[0];

  const handleDonate = async () => {
    if (needReceipt && email === "") {
      ShowAlertMessage("Please enter email address.", popTypes.error);
    } else if (needReceipt && !validateEmail(email)) {
      ShowAlertMessage("Please enter valid email address.", popTypes.error);
    } else if (selected === "") {
      ShowAlertMessage("Please select an amount.", popTypes.error);
    } else if (selected === "0") {
      ShowAlertMessage("Amount must be greater than 0.", popTypes.error);
    } else if (selectedAmount < kiosk?.minAmount) {
      ShowAlertMessage(
        `Minimum amount is $${kiosk?.minAmount}.`,
        popTypes.error,
      );
    } else {
      // dispatch(setPaymentAamount(selected));

      dispatch(setPaymentAamount(selectedAmount?.toFixed(2)));
      paymentModalVisible(true);
      dispatch(setType(null));
      dispatch(setIsCard(true));
      dispatch(
        setPaymentDetail({
          ...paymentDetail,
          destinationAccount: kiosk?.destinationAccount,
          machineLabel: machineLabel,
          email: needReceipt ? email : "",
        }),
      );
      if (lastDestinationAccount !== kiosk?.destinationAccount) {
        dispatch(setLastDestinationAccount(kiosk?.destinationAccount));
        setApiLoaderOn(true);
        await disconnectReader();
        await clearCachedCredentials();
        setApiLoaderOff();
        fetchConnectionToken();

        discoverReaders({
          discoveryMethod: kiosk?.kioskScreen?.kioskUseNFC
            ? "tapToPay"
            : "bluetoothScan",
          simulated: false,
          // simulated: true,
        });
      }
    }
  };

  const handleAutoDonate = async () => {
    dispatch(setPaymentAamount(selectedAmount?.toFixed(2)));
    dispatch(
      setPaymentDetail({
        ...paymentDetail,
        destinationAccount: kiosk?.destinationAccount,
        machineLabel: machineLabel,
      }),
    );
    dispatch(setType(null));
    dispatch(setIsCard(true));
    paymentModalVisible(true);
  };

  useEffect(() => {
    if (kiosk?.categoryQuickDonations?.length === 1 && isInitialized) {
      // setTimeout(() => {
      handleAutoDonate();
      // }, 1500);
    }
  }, [isPaymentDetailReset, isInitialized]);

  useEffect(() => {
    feeType?.status === "required" || extraFee
      ? setSelectedAmount(
          selectedAmount + selectedAmount * (feeType?.fee / 100),
        )
      : setSelectedAmount(selectedAmount);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        gap: height * 0.02,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {kiosk?.categoryQuickDonations?.length === 1 ? null : (
        <>
          <Text
            style={{
              ...styles.text,
              color: colors.secondaryColor,
            }}
          >
            Make a Donation
          </Text>
          {kiosk?.categoryQuickDonations?.length > 0 ? (
            <View
              style={{
                alignItems: "center",
                gap: height * 0.02,
              }}
            >
              <View
                style={{
                  // maxHeight: height * 0.1,
                  // width: height * 0.3,
                  maxHeight: height * 0.15,
                  width: height * 0.5,
                }}
              >
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  bounces={false}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      flexWrap: "wrap",
                      // gap: height * 0.006,
                      gap: height * 0.02,
                      justifyContent: "center",
                    }}
                  >
                    {kiosk?.categoryQuickDonations?.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        onPress={() => {
                          setSelected(item);
                          {
                            feeType?.status === "required" || extraFee
                              ? setSelectedAmount(
                                  item + item * (feeType?.fee / 100),
                                )
                              : setSelectedAmount(item);
                          }
                        }}
                        style={{
                          ...styles.render,
                          borderColor: primaryColor,
                          backgroundColor:
                            parseInt(selected) === item
                              ? primaryColor
                              : colors.bgColor,
                        }}
                      >
                        <Text
                          style={{
                            ...styles.text,
                            fontSize: fontSizes.f9,
                            fontFamily: fontFamily.medium,
                            color:
                              parseInt(selected) === item
                                ? colors.white
                                : primaryColor,
                          }}
                        >
                          ${item}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>

              <CustomInput
                maxLength={5}
                inputStyle={styles.inputStyle}
                keyboardType={"numeric"}
                value={String(selected)} // Ensure the value is a string for proper display
                placeholder={"$ Custom Amount"}
                onChangeText={(t) => {
                  let txt = removeSpecialCharacterForNum(t);
                  setSelected(txt); // Update amount state
                  {
                    feeType?.status === "required" || extraFee
                      ? setSelectedAmount(
                          parseInt(txt) + parseInt(txt) * (feeType?.fee / 100),
                        )
                      : setSelectedAmount(parseInt(txt));
                  }
                }}
              />

              {feeType?.status === "required" && (
                <Text
                  style={{
                    ...styles.text2,
                    color: primaryColor,
                  }}
                >
                  Extra {feeType?.fee}% for transaction fee.
                </Text>
              )}

              {feeType?.status === "optional" && (
                <>
                  <Pressable
                    onPress={() => {
                      // Toggle the extraFee state
                      setExtraFee(!extraFee);

                      if (!extraFee) {
                        setSelectedAmount(
                          parseInt(selected) +
                            parseInt(selected) * (feeType?.fee / 100),
                        );
                      } else {
                        setSelectedAmount(parseInt(selected));
                      }
                    }}
                    style={[styles.row, { alignSelf: "flex-start" }]}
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

                    <Text
                      style={{
                        ...styles.text2,
                        color: primaryColor,
                      }}
                    >
                      {/* Would you like to add an additional
                      {selected
                        ? ` $${(
                            (parseInt(selected) * feeType?.fee) /
                            100
                          )?.toFixed(2)}`
                        : ` ${feeType?.fee}%`}{" "}
                      cover transaction fees? */}
                      {feeType?.text?.replace(
                        "{amount}",
                        selected
                          ? `${(
                              (parseFloat(selected) * (feeType?.fee || 0)) /
                              100
                            ).toFixed(2)}`
                          : `${feeType?.fee ?? 0}%`,
                      )}
                    </Text>
                  </Pressable>
                </>
              )}

              <Pressable
                onPress={() => {
                  setNeedReceipt(!needReceipt);
                }}
                style={[styles.row, styles.receiptContainer]}
              >
                <Image
                  tintColor={primaryColor}
                  source={
                    needReceipt
                      ? appImages.checkBoxFill
                      : appImages.checkBoxEmpty
                  }
                  style={styles.img}
                />

                <Text
                  style={{
                    ...styles.text2,
                    color: primaryColor,
                  }}
                >
                  Would you like to receive a receipt?
                </Text>
              </Pressable>
              {needReceipt && (
                <CustomInput
                  maxLength={50}
                  inputStyle={styles.inputStyle}
                  keyboardType={"email-address"}
                  value={String(email)}
                  placeholder={"Please enter email address"}
                  onChangeText={(t) => {
                    let tempText = trimText(t);
                    setEmail(tempText);
                  }}
                />
              )}

              <CustomButton
                buttonStyle={{
                  ...styles.button,
                  ...buttonStyle,
                }}
                title={`DONATE ${
                  selectedAmount
                    ? selectedAmount % 1 === 0
                      ? `$${parseInt(selectedAmount)}`
                      : `$${selectedAmount?.toFixed(2)}`
                    : ""
                }`}
                titleStyle={{
                  fontSize: fontSizes.f11,
                  fontFamily: fontFamily.medium,
                  ...titleStyle,
                }}
                theme={primaryColor}
                onPress={() => {
                  handleDonate();
                }}
              />
              {/* <Text
                style={{
                  ...styles.text,
                  color: "red",
                  marginBottom: height * 0.005,
                  fontSize: fontSizes.f6,
                  fontFamily: fontFamily.bold,
                }}
              >
                Please note:{" "}
                <Text
                  style={{
                    ...styles.text,
                    color: colors.secondaryColor,
                    marginBottom: height * 0.005,
                    fontSize: fontSizes.f6,
                  }}
                >
                  Quick Donations
                  <Text
                    style={{
                      ...styles.text,
                      color: colors.secondaryColor,
                      marginBottom: height * 0.005,
                      fontSize: fontSizes.f6,
                      fontFamily: fontFamily.bold,
                    }}
                  >
                    {" "}
                    do not{" "}
                  </Text>
                </Text>
                <Text
                  style={{
                    ...styles.text,
                    color: colors.secondaryColor,
                    marginBottom: height * 0.005,
                    fontSize: fontSizes.f6,
                  }}
                >
                  include a payment receipt.
                </Text>
              </Text> */}
            </View>
          ) : (
            <View style={styles.noData}>
              <Text style={styles.noDataTxt}>No Data Found.</Text>
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default MakeADonation;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: fontSizes.f26,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },

  render: {
    // borderRadius: height * 0.005,
    borderRadius: height * 0.01,
    // height: height * 0.025,
    height: height * 0.045,
    borderWidth: height * 0.002,
    justifyContent: "center",
    // width: height * 0.05,
    width: height * 0.1,
    alignItems: "center",
  },

  button: {
    width: height * 0.5,
    height: height * 0.045,
    // width: height * 0.22,
    // height: height * 0.033,
    alignSelf: "center",
  },
  noData: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  noDataTxt: {
    fontSize: fontSizes.f16,
    color: "black",
    fontFamily: fontFamily.semiBold,
  },
  img: {
    // width: height * 0.02,
    // height: height * 0.02,
    width: height * 0.028,
    height: height * 0.028,
    borderRadius: height * 0.01,
  },
  receiptContainer: {
    alignSelf: "flex-start",
  },
  text2: {
    fontSize: fontSizes.f9,
    fontFamily: fontFamily.regular,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: height * 0.005,
    justifyContent: "center",
  },
  inputStyle: {
    borderRadius: height * 0.01,
    height: height * 0.045,
    borderWidth: height * 0.002,
    width: height * 0.5,
    fontSize: fontSizes.f9,
    padding: 0,
    paddingLeft: height * 0.01,
  },
});
