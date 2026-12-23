import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
} from "react-native-keyboard-controller";
import React, { useCallback, useEffect, useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  alphabetsOnlyWithSpace,
  billingCheck,
  categoryDonationCheck,
  removeSpecialCharacterForNum,
  trimText,
} from "../../utils/validators";
import {
  getImageUrl,
  paymentModalVisible,
  setApiLoaderOff,
  setApiLoaderOn,
} from "../../helpers/commonFunctions";
import { height, width } from "../../themes/spacing";
import {
  setIsCard,
  setLastDestinationAccount,
  setPaymentAamount,
  setPaymentDetail,
  setSlicePaymentMethod,
  setType,
} from "../../redux/slices/globalSlice";

import BackHeader from "../../components/backHeader";
import Calendar from "../../components/calander";
import CountryCodeDropDown from "../../components/countryCode/inde";
import CustomButton from "../../components/customButton";
import CustomDropDown from "../../components/customDropDown";
import CustomInput from "../../components/customInput";
import CustomRadioButton from "../../components/customRadioButton";
import CustomizeDropDown from "../../components/customizeDropDown";
import FastImage from "react-native-fast-image";
import Header from "../../components/header";
import PaymentFrequencyModal from "../../components/paymentFrequencyModal";
import RecurringDropDown from "../../components/recurringDropDown";
import RenderHTML from "react-native-render-html";
import SelectionBox from "../../components/selectionBox";
import SlotCalender from "../../components/slotCalender";
import Spacer from "../../components/spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import countryCode from "../../utils/countryCode.json";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import moment from "moment";
import { styles } from "./styles";
import { useDispatch } from "react-redux";
import { useGetCategoryDetailMutation } from "../../redux/services/auth";
import usePayment from "../../hooks/usePayment";
import { useSelector } from "react-redux";
import { fetchConnectionToken } from "../../helpers/stripeFunctions";
import { useStripeTerminal } from "@stripe/stripe-terminal-react-native";

const { codes } = countryCode;
const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";

const SlotWithDates = ({ route }) => {
  const dispatch = useDispatch();
  const detail = route?.params?.detail;
  const [getCategoryDetail] = useGetCategoryDetailMutation();
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const { initializePaymentSheet } = usePayment();
  const [selectedRecurringOption, setSelectedRecurringOption] = useState("");
  const [customFieldModalVisible, setCustomFieldModalVisible] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);

  const [merchandiseItems, setMechandiseItems] = useState([]);
  const [extraFee, setExtraFee] = useState(true);
  const [amount, setAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState(amount);
  const [feeType, setFeeType] = useState(null);

  const [selectedFrequency, setSelectedFrequency] = useState();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState();
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [categoryDetail, setCategoryDetail] = useState();

  const { primaryColor, kioskCategory, kiosk } = useSelector(
    (state) => state.persist,
  );

  const { lastDestinationAccount } = useSelector((state) => state?.global);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(detail);
  const [isCountryCodeOpen, setIsCountryCodeOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("+1");
  const [receiptOption, setReceiptOption] = useState([]);
  const [showAdvancedOption, setShowAdvancedOption] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isStartToday, setIsStartToday] = useState(true);
  const [isLifeTime, setIsLifeTime] = useState(true);
  const { disconnectReader, discoverReaders, clearCachedCredentials } =
    useStripeTerminal();
  const handleSlotSelection = (slot) => {
    setSelectedSlotId(slot);
    // setAmount(slot?.amount);

    // if (feeType?.status === "required" || extraFee) {
    //   setSelectedAmount(slot?.amount + slot?.amount * (feeType?.fee / 100));
    // } else {
    //   setSelectedAmount(slot?.amount);
    // }
  };

  const isToday = (dateString) => {
    const today = new Date();
    const inputDate = new Date(dateString);

    return (
      inputDate.getFullYear() === today.getFullYear() &&
      inputDate.getMonth() === today.getMonth() &&
      inputDate.getDate() === today.getDate()
    );
  };
  const handleDonate = async () => {
    if (categoryDetail?.categoryType === "slotWithDate") {
      // Check if there are no available slots or no slot is selected
      if (
        (!categoryDetail?.slots?.length ||
          !categoryDetail?.slots.some((slot) => slot.isAvailable)) &&
        !selectedSlotId?.slotId
      ) {
        ShowAlertMessage("No available slots.", popTypes.error);
        return; // Prevent further execution
      }

      // Check if no slot is selected when slots are available
      if (!selectedSlotId?.slotId) {
        ShowAlertMessage("Please select a slot.", popTypes.error);
        return; // Prevent further execution
      }
      if (selectedAmount < selectedSlotId?.minimumAmount) {
        ShowAlertMessage(
          `Minimum amount is $${selectedSlotId?.minimumAmount}.`,
          popTypes.error,
        );
        return; // Prevent further execution
      }
    }

    if (categoryDetail?.categoryType === "merchandise") {
      if (merchandiseItems?.length === 0) {
        ShowAlertMessage("Please Select a Slot.", popTypes.error);
        return; // Prevent further execution
      }
    }

    if (categoryDetail?.categoryType === "fixed") {
      const minimumAmount = categoryDetail?.monthlyAmount; // Assuming the minimum amount is stored in `categoryDetail.minimumAmount`
      if (selectedAmount < minimumAmount) {
        ShowAlertMessage(
          `Minimum amount is $${minimumAmount}.`,
          popTypes.error,
        );
        return; // Prevent further execution
      }
    }

    // Perform billing validation
    const isValid = categoryDonationCheck(
      fullName,
      email,
      phoneNumber,
      amount,
      selectedFrequency,
      selectedPaymentMethod,
      receiptOption,
      categoryDetail,
      selectedRecurringOption,
      isStartToday,
      isLifeTime,
      startDate,
      endDate,
    );

    if (isValid) {
      ShowAlertMessage(isValid, popTypes.error);
    } else {
      const option = categoryDetail?.recurringOption?.find(
        (item) => item.type === selectedRecurringOption,
      );
      const obj = {
        email: email,
        name: fullName,
        phone: phoneNumber,
        countryCode: countryCode,
        slotId:
          merchandiseItems?.length > 0
            ? merchandiseItems?.map((item) => item?._id)
            : selectedSlotId
            ? [selectedSlotId?.slotId]
            : [],
        categoryId: categoryDetail?._id,
        destinationAccount: categoryDetail?.destinationAccount,
        location: categoryDetail?.location,
        mailOption: receiptOption?.includes("email") ? true : false,
        smsOption: receiptOption?.includes("phone") ? true : false,
        customFields: categoryDetail?.customFields,
        endDate:
          categoryDetail?.categoryType === "fixed"
            ? categoryDetail?.endDate
            : endDate && !isLifeTime
            ? moment(endDate + "T00:00:00.000+00:00").toISOString()
            : "",
        frequency: selectedFrequency,
        isLifeTime: isLifeTime,
        startDate:
          categoryDetail?.categoryType === "fixed"
            ? categoryDetail?.startDate
            : isStartToday
            ? moment.utc().startOf("day").toISOString()
            : moment(startDate + "T00:00:00.000+00:00").toISOString(),
        type: selectedRecurringOption,
        value: option?.selectedValue?.value || "",
        oneTimeAmount: categoryDetail?.oneTimeAmount,
        monthlyAmount: categoryDetail?.monthlyAmount,
      };
      dispatch(setPaymentAamount(selectedAmount?.toFixed(2)));
      dispatch(setPaymentDetail(obj));
      dispatch(setType("slotwithDates"));
      if (selectedPaymentMethod === "card") {
        if (lastDestinationAccount !== categoryDetail?.destinationAccount) {
          dispatch(
            setLastDestinationAccount(categoryDetail?.destinationAccount),
          );
          setApiLoaderOn(true);
          await disconnectReader();
          await clearCachedCredentials();
          setApiLoaderOff();
          // fetchConnectionToken({
          //   machineLabel: "",
          //   categoryId: categoryDetail?._id,
          // });
          fetchConnectionToken();
          discoverReaders({
            discoveryMethod: kiosk?.kioskScreen?.kioskUseNFC
              ? "tapToPay"
              : "bluetoothScan",
            simulated: false,
            // simulated: true,
          });
        }

        dispatch(setIsCard(true));

        paymentModalVisible(true);
      } else {
        initializePaymentSheet(orgName, selectedAmount?.toFixed(2), false);
      }
    }
  };

  const resetStates = () => {
    setMechandiseItems([]);
    setSelectedRecurringOption("");
    setSelectedFrequency("");
    setIsLifeTime(true);
    setIsStartToday(true);
    setStartDate("");
    setEndDate("");
  };

  useEffect(() => {
    setSelectedSlotId(null);
    managerApiCall(
      getCategoryDetail,
      selected?._id,
      (res) => {
        // console.log("res: ", JSON.stringify(res));
        setCategoryDetail(res?.data);
        // setMechandiseItems([]);
        // setSelectedRecurringOption("");
        // setSelectedFrequency("");
        // setIsLifeTime(true);
        // setIsStartToday(true);
        resetStates();
        if (res?.data?.categoryType === "fixed") {
          setSelectedAmount(parseInt(res?.data?.monthlyAmount));
          setAmount(res?.data?.monthlyAmount);
          setSelectedFrequency("recurring");
        } else {
          setSelectedAmount(res?.data?.minAmount);
          setAmount(res?.data?.minAmount);
        }
      },
      () => {},
    );
  }, [selected]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
      }}
    >
      <Header />
      <View style={styles.container}>
        <View style={{ flex: 2, padding: 15 }}>
          <BackHeader />
          <Spacer height={height * 0.01} />

          {categoryDetail?.categoryType === "slotWithDate" && (
            <View style={{ ...styles.row, gap: height * 0.02 }}>
              <View style={styles.row}>
                <View
                  style={{
                    backgroundColor: "#FF0000",
                    height: height * 0.02,
                    width: height * 0.02,
                    borderRadius: 5,
                  }}
                />
                <View>
                  <Text style={{ ...styles.text2, color: primaryColor }}>
                    Unavailable
                  </Text>
                </View>
              </View>

              <View style={styles.row}>
                <View
                  style={{
                    backgroundColor: "#228B22",
                    height: height * 0.02,
                    width: height * 0.02,
                    borderRadius: 5,
                  }}
                />
                <View>
                  <Text style={{ ...styles.text2, color: primaryColor }}>
                    Available
                  </Text>
                </View>
              </View>
            </View>
          )}

          <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false}>
            {categoryDetail?.categoryType === "slotWithDate" && (
              <>
                {/* <Calendar
                  slot={categoryDetail?.slots}
                  getSlotId={handleSlotSelection}
                /> */}
                <SlotCalender
                  slot={categoryDetail?.slots}
                  getSlotId={handleSlotSelection}
                />
                {selectedSlotId && (
                  <View style={{ ...styles.row, gap: height * 0.02 }}>
                    <View style={{ ...styles.box, borderColor: "#228B22" }}>
                      <Text style={{ ...styles.text2, color: primaryColor }}>
                        Target Amount
                      </Text>
                      <Text style={{ ...styles.text2, color: primaryColor }}>
                        ${selectedSlotId?.amount}
                      </Text>
                    </View>
                    <View style={{ ...styles.box, borderColor: "#334fff" }}>
                      <Text style={{ ...styles.text2, color: primaryColor }}>
                        Collected Amount
                      </Text>
                      <Text style={{ ...styles.text2, color: primaryColor }}>
                        ${selectedSlotId?.receiveAmount}
                      </Text>
                    </View>
                    <View style={styles.box}>
                      <Text style={{ ...styles.text2, color: primaryColor }}>
                        Required Amount
                      </Text>
                      <Text style={{ ...styles.text2, color: primaryColor }}>
                        $
                        {selectedSlotId?.amount - selectedSlotId?.receiveAmount}
                      </Text>
                    </View>
                  </View>
                )}
              </>
            )}
            {/* {categoryDetail?.categoryType === "merchandise" && (
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: height * 0.01,
                  alignItems: "flex-start",
                }}
              >
                {categoryDetail?.slots?.map((slot, index) => {
                  return (
                    <Pressable
                      disabled={!slot?.isAvailable}
                      onPress={() => {
                        setSelectedSlotId(slot);
                        setAmount(slot?.amount);

                        if (feeType?.status === "required" || extraFee) {
                          setSelectedAmount(
                            slot?.amount + slot?.amount * (feeType?.fee / 100)
                          );
                        } else {
                          setSelectedAmount(slot?.amount);
                        }
                      }}
                      key={index}
                      style={{
                        ...styles.slotContainer,
                        borderColor:
                          selectedSlotId?._id === slot?._id
                            ? primaryColor
                            : "transparent",
                      }}
                    >
                      <FastImage
                        source={getImageUrl(slot?.image)}
                        style={styles.img2}
                      />
                      <Text
                        style={{
                          ...styles.text2,
                          paddingLeft: height * 0.01,
                        }}
                      >
                        {slot?.name}
                      </Text>
                      <Text
                        style={{ ...styles.text, paddingLeft: height * 0.01 }}
                      >
                        ${slot?.amount}
                      </Text>
                      <Text
                        style={{ ...styles.text, paddingLeft: height * 0.01 }}
                      >
                        {slot?.description}
                      </Text>
                      {!slot?.isAvailable && (
                        <View style={styles.close}>
                          <Text
                            style={{
                              ...styles.text,
                              color: "red",
                            }}
                          >
                            Close
                          </Text>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            )} */}

            {(categoryDetail?.categoryType === "flexible" ||
              categoryDetail?.categoryType === "fixed") && (
              <FastImage
                source={
                  categoryDetail?.categoryImage
                    ? getImageUrl(categoryDetail?.categoryImage)
                    : appImages.dummyDonationImage
                }
                style={styles.img3}
                resizeMode="contain"
              />
            )}

            {categoryDetail?.categoryType === "merchandise" && (
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: height * 0.01,
                  alignItems: "flex-start",
                }}
              >
                {categoryDetail?.slots?.map((slot, index) => {
                  const isSelected = merchandiseItems.some(
                    (item) => item._id === slot._id,
                  ); // Check if selected

                  const currItem = merchandiseItems.find(
                    (item) => item._id === slot._id,
                  );

                  return (
                    <Pressable
                      disabled={!slot?.isAvailable}
                      onPress={() => {
                        setMechandiseItems((prev) => {
                          if (isSelected) {
                            // Remove item if already selected
                            return prev.filter((item) => item._id !== slot._id);
                          } else {
                            // Add item if not selected
                            return [...prev, slot];
                          }
                        });

                        const newList = [...merchandiseItems];

                        setAmount((prev) => {
                          const prevAmount = parseInt(prev) || 0; // Ensure prev is a number
                          const slotAmount = parseInt(slot?.amount) || 0; // Ensure slot amount is a number

                          if (isSelected) {
                            return prevAmount - slotAmount;
                          } else {
                            return prevAmount + slotAmount;
                          }
                        });
                        setSelectedAmount((prev) => {
                          const prevAmount = parseInt(amount) || 0; // Ensure prev is a number
                          const slotAmount = parseInt(slot?.amount) || 0; // Ensure slot amount is a number

                          if (isSelected) {
                            const val = prevAmount - slotAmount;

                            return val + val * (feeType?.fee / 100 || 0);
                          } else {
                            const val = prevAmount + slotAmount;
                            return val + val * (feeType?.fee / 100 || 0);
                          }
                        });
                      }}
                      key={index}
                      style={{
                        ...styles.slotContainer,
                        borderColor: isSelected ? primaryColor : "transparent",
                      }}
                    >
                      <FastImage
                        source={getImageUrl(slot?.image)}
                        style={styles.img2}
                      />
                      <Text
                        style={{ ...styles.text2, paddingLeft: height * 0.01 }}
                      >
                        {slot?.name}
                      </Text>
                      <Text
                        style={{ ...styles.text, paddingLeft: height * 0.01 }}
                      >
                        ${slot?.amount}
                      </Text>
                      <Text
                        style={{ ...styles.text, paddingLeft: height * 0.01 }}
                      >
                        {slot?.description}
                      </Text>
                      {!slot?.isAvailable && (
                        <View style={styles.close}>
                          <Text style={{ ...styles.text, color: "red" }}>
                            Close
                          </Text>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            )}

            <Spacer height={height * 0.01} />
            <Text style={styles.text2}>Description</Text>
            <Spacer height={height * 0.01} />

            {/* <Text
              style={{
                ...{ ...styles.text, color: primaryColor },
                fontSize: fontSizes.f7,
              }}
            >
              {categoryDetail?.categoryDescription}
            </Text> */}
            <RenderHTML
              contentWidth={width}
              source={{ html: categoryDetail?.categoryDescription }}
              tagsStyles={{
                p: {
                  ...styles.text,
                  color: primaryColor,
                },
                li: {
                  ...styles.text,
                  color: primaryColor,
                },
                ol: {
                  ...styles.text,
                  color: primaryColor,
                },
              }}
              renderersProps={{
                ol: {
                  markerTextStyle: {
                    ...styles.text,
                    color: primaryColor,
                  },
                },
                ul: {
                  markerTextStyle: {
                    ...styles.text,
                    color: primaryColor,
                  },
                },
              }}
            />
          </ScrollView>
        </View>
        <KeyboardAwareScrollView
          nestedScrollEnabled
          style={{
            flex: 1,
            height: height * 0.38,
            // height: height * 0.46,
            ...styles.detailContainer,
            borderColor: primaryColor,
          }}
          contentContainerStyle={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
            bounces={false}
          >
            <Text
              style={{
                color: primaryColor,
                fontFamily: fontFamily.medium,
                fontSize: fontSizes.f9,
              }}
            >
              Select Category
            </Text>

            <Spacer height={height * 0.01} />
            <CustomDropDown
              data={kioskCategory}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              selected={selected}
              setSelected={setSelected}
            />

            {categoryDetail?.customFields?.map((item, index) => {
              return (
                <>
                  <Spacer height={height * 0.01} />
                  <View style={{ width: "100%", marginTop: height * 0.001 }}>
                    {item?.type === "checkbox" && (
                      <Pressable
                        onPress={() => {
                          setCategoryDetail((prev) => {
                            const updatedFields = prev?.customFields?.map(
                              (field) => {
                                if (field?.label === item?.label) {
                                  return {
                                    ...field,
                                    value: !field?.value,
                                  };
                                }
                                return field;
                              },
                            );
                            return {
                              ...prev,
                              customFields: updatedFields,
                            };
                          });
                        }}
                        style={styles.row}
                      >
                        <Image
                          tintColor={primaryColor}
                          source={
                            item?.value
                              ? appImages.checkBoxFill
                              : appImages.checkBoxEmpty
                          }
                          style={styles.img}
                        />

                        <Text
                          style={{
                            ...styles.text,
                            color: primaryColor,
                          }}
                        >
                          {item?.label}
                        </Text>
                      </Pressable>
                    )}

                    {item?.type === "text" && (
                      <CustomInput
                        isMandatory={categoryDetail?.customFieldRequired}
                        label={item?.label}
                        value={item?.value}
                        maxLength={50}
                        placeholder={item?.label}
                        onChangeText={(t) => {
                          setCategoryDetail((prev) => {
                            const updatedFields = prev?.customFields?.map(
                              (field) => {
                                if (field?.label === item?.label) {
                                  return {
                                    ...field,
                                    value: t,
                                  };
                                }
                                return field;
                              },
                            );
                            return {
                              ...prev,
                              customFields: updatedFields,
                            };
                          });
                        }}
                      />
                    )}
                    {item?.type === "dropdown" && (
                      <CustomizeDropDown
                        data={item?.dropdownOptions}
                        isOpen={openDropdownIndex === index} // open only the clicked one
                        setIsOpen={() =>
                          setOpenDropdownIndex(
                            openDropdownIndex === index ? null : index,
                          )
                        }
                        isMandatory={categoryDetail?.customFieldRequired}
                        label={item?.label}
                        selected={item?.value}
                        setSelected={(val) => {
                          setCategoryDetail((prev) => {
                            const updatedFields = prev?.customFields?.map(
                              (field) => {
                                if (field?.label === item?.label) {
                                  return {
                                    ...field,
                                    value: val?.value,
                                  };
                                }
                                return field;
                              },
                            );
                            return {
                              ...prev,
                              customFields: updatedFields,
                            };
                          });
                        }}
                      />
                    )}
                  </View>
                </>
              );
            })}

            <Spacer height={height * 0.01} />
            <Text
              style={{
                color: primaryColor,
                fontFamily: fontFamily.medium,
                fontSize: fontSizes.f9,
              }}
            >
              Frequency
            </Text>
            <Spacer height={height * 0.005} />

            <View style={styles.row}>
              {categoryDetail?.frequency.includes("oneTime") &&
                categoryDetail?.categoryType !== "fixed" && (
                  <SelectionBox
                    onPress={() => {
                      setSelectedFrequency("oneTime");
                    }}
                    text={"One Time"}
                    boxStyle={{
                      backgroundColor:
                        selectedFrequency === "oneTime"
                          ? primaryColor
                          : colors.bgColor,
                    }}
                    textStyle={{
                      color:
                        selectedFrequency === "oneTime"
                          ? colors.white
                          : primaryColor,
                    }}
                  />
                )}
              {categoryDetail?.frequency.includes("recurring") && (
                <SelectionBox
                  boxStyle={{
                    backgroundColor:
                      selectedFrequency === "recurring"
                        ? primaryColor
                        : colors.bgColor,
                  }}
                  textStyle={{
                    color:
                      selectedFrequency === "recurring"
                        ? colors.white
                        : primaryColor,
                  }}
                  onPress={() => {
                    setSelectedFrequency("recurring");
                  }}
                  text={"Recurring"}
                />
              )}
            </View>
            <Spacer height={height * 0.01} />

            {categoryDetail?.recurringOption?.length > 0 &&
              selectedFrequency === "recurring" && (
                <>
                  <Text
                    style={{
                      color: primaryColor,
                      fontFamily: fontFamily.medium,
                      fontSize: fontSizes.f9,
                    }}
                  >
                    Recurring Options
                  </Text>
                  <View style={{ flexDirection: "row" }}>
                    {categoryDetail?.recurringOption?.map((item, index) => {
                      return (
                        <View style={{ width: "25%" }}>
                          <CustomRadioButton
                            label={item?.type}
                            selected={selectedRecurringOption === item?.type}
                            onPress={(label) =>
                              setSelectedRecurringOption(label)
                            }
                          />
                        </View>
                      );
                    })}
                  </View>
                  {categoryDetail?.categoryType !== "fixed" && (
                    <>
                      <TouchableOpacity
                        style={{
                          alignSelf: "flex-end",
                        }}
                        onPress={() => {
                          setShowAdvancedOption(true);
                        }}
                      >
                        <Text
                          style={{
                            ...styles.text,
                            color: primaryColor,
                            fontSize: fontSizes.f8,
                          }}
                        >
                          Advanced Options
                        </Text>
                      </TouchableOpacity>
                      <Spacer height={height * 0.01} />
                    </>
                  )}

                  {categoryDetail?.recurringOption
                    ?.filter(
                      (opt) => opt?.type === selectedRecurringOption, // only show selected type
                    )
                    ?.map((item1, index) => {
                      return (
                        <>
                          <Spacer height={height * 0.01} />

                          <View key={index}>
                            {(item1?.type === "weekly" ||
                              item1?.type === "monthly") && (
                              <>
                                <RecurringDropDown
                                  data={item1?.value} // show correct dropdown options
                                  isOpen={openDropdownIndex === index}
                                  setIsOpen={() =>
                                    setOpenDropdownIndex(
                                      openDropdownIndex === index
                                        ? null
                                        : index,
                                    )
                                  }
                                  type={item1?.type}
                                  selected={item1?.selectedValue || {}}
                                  setSelected={(item) => {
                                    setCategoryDetail((prev) => {
                                      const updatedFields =
                                        prev?.recurringOption?.map((field) => {
                                          if (field?.type === item1?.type) {
                                            return {
                                              ...field,
                                              selectedValue: item,
                                            };
                                          }
                                          return field;
                                        });
                                      return {
                                        ...prev,
                                        recurringOption: updatedFields,
                                      };
                                    });
                                  }}
                                />
                                <Spacer height={height * 0.01} />
                              </>
                            )}
                          </View>
                        </>
                      );
                    })}
                </>
              )}
            {(isStartToday || isToday(startDate)) &&
            categoryDetail?.categoryType != "fixed" &&
            selectedRecurringOption !== "" ? (
              <>
                <Text style={{ ...styles.text, color: primaryColor }}>
                  <Text style={{ ...styles.text, color: colors.red }}>
                    Note:{" "}
                  </Text>
                  As your donation plan starts today, the first payment will be
                  collected immediately, and the next payment will be charged on
                  your selected date. You can adjust this in the advance
                  options.
                </Text>
                <Spacer height={height * 0.01} />
              </>
            ) : categoryDetail?.categoryType == "fixed" &&
              selectedRecurringOption !== "" ? (
              <>
                <Text style={{ ...styles.text, color: primaryColor }}>
                  <Text style={{ ...styles.text, color: colors.red }}>
                    Note:{" "}
                  </Text>
                  Since the start date for this category has passed, the first
                  payment will be collected immediately, and future payments
                  will follow your selected schedule.
                </Text>
                <Spacer height={height * 0.01} />
              </>
            ) : (
              <Spacer height={height * 0.0} />
            )}

            <CustomInput
              label={"Billing Details"}
              value={fullName}
              maxLength={32}
              placeholder="Full Name"
              onChangeText={(t) => {
                let txt = alphabetsOnlyWithSpace(t);
                setFullName(txt);
              }}
            />
            <Spacer height={height * 0.01} />

            <CustomInput
              value={email}
              placeholder="Email Address"
              onChangeText={(t) => {
                let txt = trimText(t);
                setEmail(txt);
              }}
            />

            <Spacer height={height * 0.01} />
            <View style={styles.row}>
              <View style={{ flex: 0.3 }}>
                <CountryCodeDropDown
                  data={codes}
                  isOpen={isCountryCodeOpen}
                  setIsOpen={setIsCountryCodeOpen}
                  selected={countryCode}
                  setSelected={setCountryCode}
                />
              </View>
              <View style={{ flex: 1 }}>
                <CustomInput
                  keyboardType="numeric"
                  value={phoneNumber}
                  maxLength={15}
                  placeholder="Phone Number"
                  onChangeText={(t) => {
                    let txt = removeSpecialCharacterForNum(t);
                    setPhoneNumber(txt);
                  }}
                />
              </View>
            </View>

            <Spacer height={height * 0.01} />
            {categoryDetail?.categoryType === "merchandise" ? (
              <View style={{ ...styles.row, justifyContent: "space-between" }}>
                <View>
                  <Text
                    style={{
                      color: primaryColor,
                      fontFamily: fontFamily.medium,
                      fontSize: fontSizes.f9,
                    }}
                  >
                    Total Amount
                  </Text>
                  <Text
                    style={{
                      color: primaryColor,
                      fontFamily: fontFamily.medium,
                      fontSize: fontSizes.f9,
                    }}
                  >
                    ${amount ? amount : "0"}
                    {/* {merchandiseItems?.length > 0
                      ? merchandiseItems?.reduce((a, b) => a + b.amount, 0)
                      : "0"} */}
                  </Text>
                </View>
                <View>
                  <Text
                    style={{
                      color: primaryColor,
                      fontFamily: fontFamily.medium,
                      fontSize: fontSizes.f9,
                    }}
                  >
                    Total Items
                  </Text>
                  <Text
                    style={{
                      color: primaryColor,
                      fontFamily: fontFamily.medium,
                      fontSize: fontSizes.f9,
                    }}
                  >
                    {merchandiseItems?.length}
                  </Text>
                </View>
              </View>
            ) : (
              <>
                <Text
                  style={{
                    color: primaryColor,
                    fontFamily: fontFamily.medium,
                    fontSize: fontSizes.f9,
                  }}
                >
                  {categoryDetail?.categoryType === "fixed" ? (
                    "Monthly Amount"
                  ) : (
                    <>
                      Select or enter an amount{" "}
                      {categoryDetail?.minAmount > 0 && (
                        <Text style={{ color: "red", fontSize: fontSizes.f6 }}>
                          (Minimum Amount: ${categoryDetail?.minAmount})
                        </Text>
                      )}
                    </>
                  )}
                </Text>
                <Spacer height={height * 0.005} />
              </>
            )}

            {categoryDetail?.categoryType !== "fixed" &&
              categoryDetail?.categoryType !== "merchandise" && (
                <>
                  <ScrollView
                    nestedScrollEnabled
                    style={{ maxHeight: height * 0.11 }}
                    showsVerticalScrollIndicator={false}
                  >
                    <View
                      style={{
                        flexWrap: "wrap",
                        flexDirection: "row",
                        gap: height * 0.01,
                      }}
                    >
                      {categoryDetail?.quickDonations?.map((item) => {
                        return (
                          <SelectionBox
                            disabled={
                              categoryDetail?.minAmount > 0 &&
                              item < categoryDetail?.minAmount
                            }
                            onPress={() => {
                              setAmount(item);
                              {
                                feeType?.status === "required" || extraFee
                                  ? setSelectedAmount(
                                      item + item * (feeType?.fee / 100 || 0),
                                    )
                                  : setSelectedAmount(item);
                              }
                            }}
                            text={`$${item}`}
                            boxStyle={{
                              backgroundColor:
                                parseInt(amount) === item
                                  ? primaryColor
                                  : colors.bgColor,
                            }}
                            textStyle={{
                              color:
                                parseInt(amount) === item
                                  ? colors.white
                                  : primaryColor,
                            }}
                          />
                        );
                      })}
                    </View>
                  </ScrollView>
                  <Spacer height={height * 0.01} />
                </>
              )}

            {categoryDetail?.categoryType !== "merchandise" && (
              <>
                <CustomInput
                  keyboardType="numeric"
                  value={String(amount)}
                  maxLength={6}
                  placeholder="Amount"
                  onChangeText={(t) => {
                    let txt = removeSpecialCharacterForNum(t);
                    setAmount(txt);
                    {
                      feeType?.status === "required" || extraFee
                        ? setSelectedAmount(
                            parseInt(txt) +
                              parseInt(txt) * (feeType?.fee / 100 || 0),
                          )
                        : setSelectedAmount(parseInt(txt));
                    }
                  }}
                />
                <Spacer height={height * 0.005} />
              </>
            )}
            {feeType?.status === "required" && (
              <Text style={{ ...styles.text, color: primaryColor }}>
                {feeType?.text?.replace(
                  "{amount}",
                  amount
                    ? `$${(
                        (parseFloat(amount) * (feeType?.fee || 0)) /
                        100
                      ).toFixed(2)}`
                    : `${feeType?.fee ?? 0}%`,
                )}
              </Text>
            )}

            {feeType?.status === "optional" && (
              <>
                <Pressable
                  onPress={() => {
                    setExtraFee(!extraFee);

                    if (!extraFee) {
                      setSelectedAmount(
                        parseInt(amount) +
                          parseInt(amount) * (feeType?.fee / 100),
                      );
                    } else {
                      setSelectedAmount(parseInt(amount));
                    }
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
                    <Text style={{ ...styles.text, color: primaryColor }}>
                      {feeType?.text?.replace(
                        "{amount}",
                        amount
                          ? `$${(
                              (parseFloat(amount) * (feeType?.fee || 0)) /
                              100
                            ).toFixed(2)}`
                          : `${feeType?.fee ?? 0}%`,
                      )}
                    </Text>
                  </View>
                </Pressable>
              </>
            )}

            {categoryDetail?.categoryType === "fixed" && (
              <>
                <Spacer height={height * 0.005} />

                <CustomInput
                  label={"One Time Amount"}
                  editable={false}
                  value={`${categoryDetail?.oneTimeAmount}`}
                />
                <Spacer height={height * 0.01} />
                <View style={styles.dateContainer}>
                  <Image
                    source={appImages.calander}
                    style={[
                      styles.calenderIcon,
                      {
                        tintColor: "blue",
                      },
                    ]}
                    resizeMode="contain"
                  />
                  <Spacer width={width * 0.02} />
                  <View style={{ flexDirection: "row", gap: 15, flex: 1 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.selectDateText}>Start Date</Text>
                      <Text
                        style={[
                          styles.dateText,
                          {
                            color: primaryColor,
                          },
                        ]}
                      >
                        {moment(categoryDetail?.startDate).format("DD/MM/YYYY")}
                      </Text>
                    </View>
                  </View>

                  <Image
                    source={appImages.calander}
                    style={[
                      styles.calenderIcon,
                      {
                        tintColor: colors.red,
                      },
                    ]}
                    resizeMode="contain"
                  />
                  <Spacer width={width * 0.02} />
                  <View style={{ flexDirection: "row", gap: 15, flex: 1 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.selectDateText}>End Date</Text>
                      <Text
                        style={[
                          styles.dateText,
                          {
                            color: primaryColor,
                          },
                        ]}
                      >
                        {moment(categoryDetail?.endDate).format("DD/MM/YYYY")}
                      </Text>
                    </View>
                  </View>
                </View>
              </>
            )}

            <Spacer height={height * 0.01} />
            <Text
              style={{
                color: primaryColor,
                fontFamily: fontFamily.medium,
                fontSize: fontSizes.f9,
              }}
            >
              Select Payment Method
            </Text>
            <Spacer height={height * 0.005} />

            <View style={styles.row}>
              {categoryDetail?.paymentMethods
                ?.filter(
                  (item) =>
                    item?.method === "card" ||
                    item?.method === "us_bank_account",
                )
                ?.map((item) => (
                  <SelectionBox
                    onPress={() => {
                      setSelectedPaymentMethod(item?.method);
                      dispatch(setSlicePaymentMethod(item?.method));
                      setFeeType(item);
                      setSelectedAmount(
                        parseInt(amount) +
                          parseInt(amount) * (item?.fee / 100 || 0),
                      );
                    }}
                    text={item?.method === "card" ? "Card" : "ACH"}
                    boxStyle={{
                      backgroundColor:
                        selectedPaymentMethod === item?.method
                          ? primaryColor
                          : colors.bgColor,
                    }}
                    textStyle={{
                      color:
                        selectedPaymentMethod === item?.method
                          ? colors.white
                          : primaryColor,
                    }}
                  />
                ))}
            </View>

            <Spacer height={height * 0.01} />
            <Text
              style={{
                color: primaryColor,
                fontFamily: fontFamily.medium,
                fontSize: fontSizes.f9,
              }}
            >
              Receipt Option
            </Text>
            <Spacer height={height * 0.005} />

            <View style={styles.row}>
              <Pressable
                onPress={() => {
                  setReceiptOption(
                    receiptOption.includes("phone")
                      ? receiptOption.filter((item) => item !== "phone")
                      : [...receiptOption, "phone"],
                  );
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
                    ...styles.text,
                    color: primaryColor,
                  }}
                >
                  SMS
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  setReceiptOption(
                    receiptOption.includes("email")
                      ? receiptOption.filter((item) => item !== "email")
                      : [...receiptOption, "email"],
                  );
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
                    ...styles.text,
                    color: primaryColor,
                  }}
                >
                  Email
                </Text>
              </Pressable>
            </View>
            <Spacer height={height * 0.05} />
          </ScrollView>
          <View
            style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
            }}
          >
            <CustomButton
              onPress={() => handleDonate()}
              buttonStyle={{ width: "100%" }}
              title={`DONATE ${
                selectedAmount
                  ? selectedAmount % 1 === 0
                    ? `$${parseInt(selectedAmount)}`
                    : `$${selectedAmount?.toFixed(2)}`
                  : ""
              }`}
            />
          </View>

          {/* <Spacer height={height * 0.03} /> */}
        </KeyboardAwareScrollView>
      </View>
      <View>
        <PaymentFrequencyModal
          isStartToday={isStartToday}
          isLifeTime={isLifeTime}
          setIsLifeTime={setIsLifeTime}
          setIsStartToday={setIsStartToday}
          visible={showAdvancedOption}
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          onClose={() => {
            setShowAdvancedOption(false);
          }}
          onSave={() => {
            setShowAdvancedOption(false);
          }}
        />
      </View>
    </View>
  );
};

export default SlotWithDates;
