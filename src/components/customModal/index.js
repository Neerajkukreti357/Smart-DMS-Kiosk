import {
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import { emailCheck, trimText } from "../../utils/validators";
import { height, width } from "../../themes/spacing";

import CustomButton from "../customButton";
import CustomInput from "../customInput";
import Spacer from "../spacer";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { useSelector } from "react-redux";

const CustomModal = ({
  isVisible,
  message,
  onClose,
  leftButtonTitle,
  rightButtonTitle,
  onLeftPress,
  onRightPress,
  email,
  setEmail,
  hasPledge,
}) => {
  const { primaryColor } = useSelector((state) => state.persist);

  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={isVisible}
      onRequestClose={onClose}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={styles.modalOverlay}
      >
        <Pressable
          onPress={() => Keyboard.dismiss()}
          style={styles.modalContainer}
        >
          {/* <Text
            style={{
              ...styles.messageText,
              color: primaryColor,
            }}
          >
            {message}
          </Text> */}
          <CustomInput
            label={"Email Address"}
            placeholder={"Enter Email Address"}
            value={email}
            onChangeText={(text) => {
              let t = trimText(text);
              setEmail(t);
            }}
          />
          <Spacer height={height * 0.03} />
          <View style={styles.row}>
            <CustomButton
              buttonStyle={{
                width: height * 0.1,
              }}
              theme={primaryColor}
              title={leftButtonTitle}
              onPress={() => {
                const isValid = emailCheck(email);
                if (isValid) {
                  ShowAlertMessage(isValid, popTypes.error);
                } else {
                  onLeftPress();
                }
              }}
            />
            {hasPledge && (
              <CustomButton
                buttonStyle={{
                  width: height * 0.1,
                }}
                theme={primaryColor}
                title={rightButtonTitle}
                onPress={() => {
                  const isValid = emailCheck(email);
                  if (isValid) {
                    ShowAlertMessage(isValid, popTypes.error);
                  } else {
                    onRightPress();
                  }
                }}
              />
            )}
          </View>
        </Pressable>
      </TouchableOpacity>
    </Modal>
  );
};

export default CustomModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  modalContainer: {
    backgroundColor: "white",
    padding: height * 0.02,
    borderRadius: height * 0.01,
    width: height * 0.3,
    // alignItems: "center",
  },
  messageText: {
    fontSize: fontSizes.f8,
    marginBottom: height * 0.02,
    textAlign: "center",
    fontFamily: fontFamily.medium,
  },
  row: {
    flexDirection: "row",
    gap: height * 0.04,
    justifyContent: "space-around",
  },
});
