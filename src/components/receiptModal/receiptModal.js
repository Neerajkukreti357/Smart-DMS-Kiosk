import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { height, width } from "../../themes/spacing";
import { useDispatch, useSelector } from "react-redux";

import CustomButton from "../customButton";
import React from "react";
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { paymentModalVisible } from "../../helpers/commonFunctions";
import { setIsCard } from "../../redux/slices/globalSlice";

const ReceiptModal = ({ visible, onPress, setVisible }) => {
  const dispatch = useDispatch();
  const { primaryColor, kiosk } = useSelector((state) => state.persist);
  return (
    visible && (
      <Pressable
        onPress={() => {
          setVisible(false);
        }}
        style={styles.modalBackground}
      >
        <Pressable style={styles.activityIndicatorWrapper}>
          <Spacer height={height * 0.01} />

          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              height: height * 0.06,
              width: height * 0.06,
              borderRadius: height * 0.06,
              backgroundColor: primaryColor,
            }}
          >
            <Image
              source={appImages.check}
              style={{
                height: height * 0.05,
                width: height * 0.05,
              }}
              resizeMode="contain"
              tintColor={colors.white}
            />
          </View>

          <Spacer height={height * 0.01} />

          <Text
            style={{
              color: primaryColor,
              fontFamily: fontFamily.bold,
              fontSize: fontSizes.f8,
            }}
          >
            Receipt Sent
          </Text>
          <Text
            style={{
              color: primaryColor,
              fontFamily: fontFamily.medium,
              fontSize: fontSizes.f6,
              textAlign: "center",
            }}
          >
            Thank you so much for your generosity.
          </Text>
          <Text
            style={{
              color: primaryColor,
              fontFamily: fontFamily.medium,
              fontSize: fontSizes.f6,
              textAlign: "center",
            }}
          >
            Your donation is successfully received and your payment receipt will
            be sent to your{" "}
            <Text
              style={{
                color: primaryColor,
                fontFamily: fontFamily.bold,
                fontSize: fontSizes.f6,
                textAlign: "center",
              }}
            >
              Email.
            </Text>
          </Text>

          <Spacer height={height * 0.01} />

          <CustomButton
            onPress={onPress}
            buttonStyle={{ width: height * 0.05 }}
            title={"Ok"}
            titleStyle={{ fontSize: fontSizes.f9 }}
          />
        </Pressable>
      </Pressable>
    )
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "space-around",
    position: "absolute",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    zIndex: 1,
  },
  activityIndicatorWrapper: {
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 2,
    backgroundColor: colors.bgColor,
    padding: 20,
    width: height * 0.3,
  },
});

export default ReceiptModal;
