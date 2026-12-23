import { Alert, Image, ScrollView, Text, View } from "react-native";
import {
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
} from "react-native-keyboard-controller";
import React, { useEffect, useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  donateCheck,
  removeSpecialCharacterForNum,
} from "../../utils/validators";
import { height, width } from "../../themes/spacing";

import BackHeader from "../../components/backHeader";
import CustomButton from "../../components/customButton";
import CustomInput from "../../components/customInput";
import FastImage from "react-native-fast-image";
import Header from "../../components/header";
import SelectionBox from "../../components/selectionBox";
import Spacer from "../../components/spacer";
import { appImages } from "../../themes/appImages";
import axios from "axios";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { getImageUrl } from "../../helpers/commonFunctions";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { navigate } from "../../navigations/navigationServices";
import { routesConstants } from "../../navigations/routeConstants";
import { styles } from "./styles";
import { useGetCategoryDetailMutation } from "../../redux/services/auth";
import { useSelector } from "react-redux";

const MakeDonations = ({ route }) => {
  const detail = route?.params?.detail;
  const [getCategoryDetail] = useGetCategoryDetailMutation();
  const [categoryDetail, setCategoryDetail] = useState();
  useEffect(() => {
    managerApiCall(
      getCategoryDetail,
      detail?._id,
      (res) => {
        setCategoryDetail(res?.data);
      },
      () => {}
    );
  }, []);

  const [amount, setAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState();
  const [selectedFrequency, setSelectedFrequency] = useState();

  const { primaryColor } = useSelector((state) => state.persist);

  const onDonatePress = () => {
    const isValid = donateCheck(amount, selectedFrequency);
    if (isValid) {
      ShowAlertMessage(isValid, popTypes.error);
    } else {
      navigate(routesConstants.slotwithDates, {
        amount: amount,
        frequency: selectedFrequency,
        data: categoryDetail,
      });
    }
  };

  return (
    <KeyboardAvoidingView
      // scrollEnabled={false}
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
      }}
      // behavior={Platform.OS === "ios" ? "padding" : "padding"}
    >
      <Header />
      <View style={styles.container}>
        <View style={{ flex: 2, padding: height * 0.015 }}>
          <BackHeader />
          <Spacer height={height * 0.01} />
          <Text style={styles.text2}>Supporting a Cause</Text>
          <Spacer height={height * 0.01} />

          <View
            style={{
              ...styles.tags,
              borderColor: primaryColor,
            }}
          >
            <Text style={{ ...styles.text, color: primaryColor }}>
              {categoryDetail?.categoryType?.toUpperCase()}
            </Text>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} nestedScrollEnabled>
            <Spacer height={height * 0.01} />

            <FastImage
              source={
                categoryDetail?.categoryImage
                  ? getImageUrl(categoryDetail?.categoryImage)
                  : appImages.dummyDonationImage
              }
              // resizeMode="contain"
              style={styles.img}
            />

            <Spacer height={height * 0.01} />
            <Text
              style={{
                ...styles.text,
                fontSize: fontSizes.f7,
                fontFamily: fontFamily.medium,
                color: primaryColor,
              }}
            >
              {categoryDetail?.categoryDescription}
            </Text>
          </ScrollView>
        </View>
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
          style={{ flex: 1, padding: 15 }}
          // bottomOffset={20}
        >
          <View
            style={{ ...styles.detailContainer, borderColor: primaryColor }}
          >
            <Text style={styles.text2}>Select or enter an amount</Text>
            <Spacer height={height * 0.01} />
            <ScrollView
              style={{ maxHeight: height * 0.15 }}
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
                      onPress={() => {
                        setAmount(String(item)); // Update amount state with selected item
                        setSelectedAmount(item); // Synchronize selectedAmount state
                      }}
                      text={`$${item}`}
                      boxStyle={{
                        backgroundColor:
                          selectedAmount === item
                            ? primaryColor
                            : colors.bgColor,
                      }}
                      textStyle={{
                        color:
                          selectedAmount === item ? colors.white : primaryColor,
                      }}
                    />
                  );
                })}
              </View>
            </ScrollView>

            <Spacer height={height * 0.01} />
            <CustomInput
              keyboardType={"numeric"}
              value={String(amount)} // Ensure the value is a string for proper display
              placeholder={"$"}
              onChangeText={(t) => {
                let txt = removeSpecialCharacterForNum(t);
                setAmount(txt); // Update amount state
                setSelectedAmount(Number(txt)); // Synchronize selectedAmount state
              }}
            />
            <Spacer height={height * 0.01} />

            <Text style={styles.text2}>Frequency</Text>
            <Spacer height={height * 0.01} />

            <View style={styles.row}>
              {categoryDetail?.mapMode.includes("oneTime") && (
                <SelectionBox
                  onPress={() => {
                    setSelectedFrequency("One Time");
                  }}
                  text={"One Time"}
                  boxStyle={{
                    backgroundColor:
                      selectedFrequency === "One Time"
                        ? primaryColor
                        : colors.bgColor,
                  }}
                  textStyle={{
                    color:
                      selectedFrequency === "One Time"
                        ? colors.white
                        : primaryColor,
                  }}
                />
              )}
              {categoryDetail?.mapMode.includes("recurring") && (
                <SelectionBox
                  boxStyle={{
                    backgroundColor:
                      selectedFrequency === "Recurring"
                        ? primaryColor
                        : colors.bgColor,
                  }}
                  textStyle={{
                    color:
                      selectedFrequency === "Recurring"
                        ? colors.white
                        : primaryColor,
                  }}
                  onPress={() => {
                    setSelectedFrequency("Recurring");
                  }}
                  text={"Recurring"}
                />
              )}
            </View>
            <Spacer height={width * 0.04} />
            <CustomButton
              onPress={() => onDonatePress()}
              buttonStyle={{ width: "100%" }}
              title={"Donate"}
            />
          </View>
        </KeyboardAwareScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default MakeDonations;
