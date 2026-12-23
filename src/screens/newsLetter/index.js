import {
  Image,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useCallback, useRef, useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import {
  alphabetsOnly,
  newsLetterChecBak,
  newsLetterCheck,
  numericTextOnly,
  removeSpecialCharacterForNum,
  trimText,
  trimTextWithEmoji,
} from "../../utils/validators";
import { goBack, reset } from "../../navigations/navigationServices";
import countryCode from "../../utils/countryCode.json";
import BackHeader from "../../components/backHeader";
import CustomButton from "../../components/customButton";
import CustomInput from "../../components/customInput";
import Header from "../../components/header";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import Spacer from "../../components/spacer";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import { useSelector } from "react-redux";
import CountryCodeDropDown from "../../components/countryCode/inde";
const { codes } = countryCode;
const NewsLetter = () => {
  const { primaryColor, kiosk } = useSelector((state) => state.persist);
  const [isCountryCodeOpen, setIsCountryCodeOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("+1");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    streetAddress: "",
  });
  const { firstName, lastName, email, phone, streetAddress } = form;

  const inputRefs = {
    firstName: useRef(null),
    lastName: useRef(null),
    email: useRef(null),
    phone: useRef(null),
    streetAddress: useRef(null),
  };

  const handleChange = useCallback((name, value) => {
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  }, []);

  const handleSubscribe = () => {
    const isError = newsLetterCheck(
      firstName,
      lastName,
      email,
      phone,
      streetAddress
    );
    if (isError) {
      ShowAlertMessage(isError, popTypes.error);
    } else {
      ShowAlertMessage("Subscribed to newsletter.", popTypes.info);
      reset(kiosk?.kioskScreen?.theme, 0);
    }
  };

  return (
    <Pressable
      onPress={() => Keyboard.dismiss()}
      style={{
        flex: 1,
      }}
    >
      <Header showSubscibe={false} />
      <View style={styles.container}>
        <BackHeader />
        <Text
          style={{
            ...styles.text,
            color: colors.secondaryColor,
          }}
        >
          Newsletter
        </Text>
      </View>

      <KeyboardAwareScrollView
        nestedScrollEnabled
        style={{
          height: height * 0.6,
          ...styles.detailContainer,
          borderColor: primaryColor,
          width: "40%",
          alignSelf: "center",
        }}
        // contentContainerStyle={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            ...styles.text,
            color: colors.secondaryColor,
            textAlign: "center",
            fontSize: fontSizes.f13,
          }}
        >
          Subscribe to Newsletter
        </Text>
        <Spacer height={height * 0.01} />

        <CustomInput
          ref={inputRefs.firstName}
          label={"First Name"}
          value={firstName}
          maxLength={25}
          placeholder="Enter First Name"
          onChangeText={(t) => {
            let txt = alphabetsOnly(t);
            handleChange("firstName", txt);
          }}
          onSubmitEditing={() => inputRefs.lastName.current.focus()}
          returnKeyType="next"
        />
        <Spacer height={height * 0.01} />

        <CustomInput
          ref={inputRefs.lastName}
          label={"Last Name"}
          value={lastName}
          maxLength={25}
          placeholder="Enter Last Name"
          onChangeText={(t) => {
            let txt = alphabetsOnly(t);
            handleChange("lastName", txt);
          }}
          onSubmitEditing={() => inputRefs.email.current.focus()}
          returnKeyType="next"
        />
        <Spacer height={height * 0.01} />

        <CustomInput
          ref={inputRefs.email}
          label={"Email Address"}
          value={email}
          placeholder="Enter Email Address"
          onChangeText={(t) => {
            let txt = trimText(t);
            handleChange("email", txt);
          }}
          maxLength={50}
          onSubmitEditing={() => inputRefs.phone.current.focus()}
          returnKeyType="next"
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
              dropdownContainerStyle={{ height: height * 0.1 }}
            />
          </View>
          <View style={{ flex: 1 }}>
            <CustomInput
              ref={inputRefs.phone}
              keyboardType="numeric"
              value={phone}
              maxLength={15}
              placeholder="Phone Number"
              onChangeText={(t) => {
                let txt = removeSpecialCharacterForNum(t);
                handleChange("phone", txt);
              }}
              onSubmitEditing={() => inputRefs.streetAddress.current.focus()}
              returnKeyType="next"
            />
          </View>
        </View>
        <Spacer height={height * 0.01} />

        <CustomInput
          ref={inputRefs.streetAddress}
          label={"Street Address"}
          value={streetAddress}
          maxLength={25}
          placeholder="Enter Street Address"
          onChangeText={(t) => {
            let txt = trimTextWithEmoji(t);
            handleChange("streetAddress", txt);
          }}
          onSubmitEditing={() => Keyboard.dismiss()}
          returnKeyType="done"
        />
        <Spacer height={height * 0.05} />

        <View
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
          }}
        >
          <CustomButton
            onPress={handleSubscribe}
            buttonStyle={{ width: "100%" }}
            title={`Subscribe`}
          />
        </View>
      </KeyboardAwareScrollView>
    </Pressable>
  );
};

export default NewsLetter;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    paddingHorizontal: 30,
    gap: height * 0.015,
  },
  text: {
    fontSize: fontSizes.f10,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },
  detailContainer: {
    borderWidth: height * 0.0015,
    borderRadius: height * 0.01,
    padding: height * 0.01,
    marginBottom: height * 0.01,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: height * 0.005,
  },
});
