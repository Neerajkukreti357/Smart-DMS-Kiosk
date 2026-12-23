import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import { height, width } from "../../themes/spacing";
import {
  setIsCampaign,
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
import { managerApiCall } from "../../helpers/manageApiCallFun";
import {
  paymentModalVisible,
  setApiLoaderOff,
  setApiLoaderOn,
} from "../../helpers/commonFunctions";
import { removeSpecialCharacterForNum } from "../../utils/validators";
import { useStripe } from "@stripe/stripe-react-native";
import { useStripeTerminal } from "@stripe/stripe-terminal-react-native";
import { fetchConnectionToken } from "../../helpers/stripeFunctions";

const QuickDonation = ({ buttonStyle, titleStyle, mainContainer }) => {
  const dispatch = useDispatch();

  const { primaryColor, kiosk } = useSelector((state) => state.persist);
  const [selected, setSelected] = useState(kiosk?.minAmount);
  const [selectedAmount, setSelectedAmount] = useState(selected);

  const [extraFee, setExtraFee] = useState(false);

  const { paymentDetail, lastDestinationAccount } = useSelector(
    (state) => state?.global,
  );
  const machineLabel = envConfig.MACHINE_LABEL;

  const feeType =
    kiosk?.kioskPaymentMethods?.length > 1
      ? kiosk?.kioskPaymentMethods.find((item) => item?.paymentMethod == "Card")
      : kiosk?.kioskPaymentMethods[0];

  const { disconnectReader, discoverReaders, clearCachedCredentials, set } =
    useStripeTerminal();

  return (
    <View
      style={{
        flex: 1,
        gap: 10,
        ...mainContainer,
      }}
    >
      <Text
        style={{
          ...styles.text,
          color: colors.secondaryColor,
        }}
      >
        QUICK DONATIONS
      </Text>
      <Text
        style={{
          ...styles.text,
          color: colors.secondaryColor,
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
        include a receipt.
      </Text>

      {kiosk?.categoryQuickDonations?.length > 0 ? (
        <View
          style={{
            justifyContent: "space-between",
            flex: 1,
          }}
        >
          <View
            style={{
              height: height * 0.06,
            }}
          >
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: height * 0.006,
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
                        fontSize: fontSizes.f6,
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

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: height * 0.01,
              // flex: 1,
            }}
          >
            <View
              style={{
                width: "50%",
              }}
            >
              <CustomInput
                maxLength={5}
                inputStyle={{
                  borderRadius: height * 0.005,
                  height: height * 0.033,
                  borderWidth: height * 0.002,
                  justifyContent: "center",
                  // width: height * 0.15,
                  fontSize: fontSizes.f6,
                  padding: 0,
                  paddingLeft: height * 0.01,
                }}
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
            </View>

            <View
              style={
                {
                  // width: "40%",
                }
              }
            >
              <CustomButton
                buttonStyle={{
                  ...styles.button,
                  ...buttonStyle,
                }}
                // title={`DONATE${selected ? ` $${selected}` : ""}`}
                title={`DONATE ${
                  selectedAmount
                    ? selectedAmount % 1 === 0
                      ? `$${parseInt(selectedAmount)}`
                      : `$${selectedAmount?.toFixed(2)}`
                    : ""
                }`}
                titleStyle={{ fontSize: fontSizes.f8, ...titleStyle }}
                theme={primaryColor}
                onPress={async () => {
                  if (selected === "") {
                    ShowAlertMessage(
                      "Please select an amount.",
                      popTypes.error,
                    );
                  } else if (selected === "0") {
                    ShowAlertMessage(
                      "Amount must be greater than 0.",
                      popTypes.error,
                    );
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
                    // dispatch();

                    dispatch(
                      setPaymentDetail({
                        ...paymentDetail,
                        destinationAccount: kiosk?.destinationAccount,
                        location: kiosk?.location,
                        machineLabel: machineLabel,
                      }),
                    );
                    // setPaymentDetail({
                    //   destinationAccount: kiosk?.destinationAccount,
                    // })
                    if (lastDestinationAccount !== kiosk?.destinationAccount) {
                      dispatch(
                        setLastDestinationAccount(kiosk?.destinationAccount),
                      );
                      setApiLoaderOn(true);
                      await disconnectReader();
                      await clearCachedCredentials();
                      setApiLoaderOff();
                      fetchConnectionToken();

                      discoverReaders({
                        discoveryMethod: kiosk?.kioskScreen?.kioskUseNFC
                          ? "tapToPay"
                          : "bluetoothScan",
                        // simulated: true,
                        simulated: false,
                      });
                    }

                    dispatch(setIsCard(true));

                    // }
                  }
                }}
              />
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.noData}>
          <Text style={styles.noDataTxt}>No Data Found.</Text>
        </View>
      )}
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
            style={styles.row}
          >
            <Image
              tintColor={primaryColor}
              source={
                extraFee ? appImages.checkBoxFill : appImages.checkBoxEmpty
              }
              style={styles.img}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  ...styles.text2,
                  color: primaryColor,
                }}
              >
                Would you like to add an additional
                {selected
                  ? ` $${((parseInt(selected) * feeType?.fee) / 100)?.toFixed(
                      2,
                    )}`
                  : ` ${feeType?.fee}%`}{" "}
                cover transaction fees?
              </Text>
            </View>
          </Pressable>
        </>
      )}
    </View>
  );
};

export default QuickDonation;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: fontSizes.f10,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },

  render: {
    borderRadius: height * 0.005,
    height: height * 0.025,
    borderWidth: height * 0.002,
    justifyContent: "center",
    width: height * 0.05,
    alignItems: "center",
  },

  button: {
    width: height * 0.12,
    height: height * 0.033,
    alignSelf: "center",
  },
  noData: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  noDataTxt: {
    fontSize: fontSizes.f12,
    color: "black",
    fontFamily: fontFamily.semiBold,
  },
  img: {
    width: height * 0.02,
    height: height * 0.02,
    borderRadius: 10,
  },
  text2: {
    fontSize: fontSizes.f6,
    fontFamily: fontFamily.regular,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: height * 0.005,
  },
});
