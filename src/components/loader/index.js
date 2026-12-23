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

const arrowDirection = {
  topLeft: "-135deg", // counter-clockwise to top-left
  topMiddle: "-90deg", // straight up
  topRight: "-45deg", // top-right
  middleLeft: "-180deg", // left
  center: "0deg", // right (default)
  middleRight: "0deg", // right
  bottomLeft: "-225deg", // bottom-left
  bottomMiddle: "-270deg", // straight down
  bottomRight: "-315deg", // bottom-right
};

const Loader = ({ visible, onPress, setVisible, disableOuterPress }) => {
  const dispatch = useDispatch();
  const { primaryColor, kiosk } = useSelector((state) => state.persist);

  return (
    visible && (
      <Pressable
        disabled={disableOuterPress}
        onPress={() => {
          if (setVisible) {
            setVisible(false);
          } else {
            paymentModalVisible(false);
            dispatch(setIsCard(false));
          }
        }}
        style={styles.modalBackground}
      >
        <Pressable style={styles.activityIndicatorWrapper}>
          {kiosk?.kioskStripeIntegration && (
            <>
              <Text
                style={{
                  color: primaryColor,
                  fontFamily: fontFamily.bold,
                  fontSize: fontSizes.f10,
                }}
              >
                Loading
              </Text>

              <ActivityIndicator
                color={primaryColor || colors.primaryColor}
                size={60}
                animating={true}
              />
              <Spacer height={height * 0.01} />
              {kiosk?.kioskScreen?.kioskUseNFC ? (
                <Image
                  resizeMode="contain"
                  tintColor={primaryColor || colors.primaryColor}
                  source={
                    kiosk?.kioskScreen?.nfcPostions === "center"
                      ? appImages.nfcImage
                      : appImages.nfcArrow
                  }
                  style={{
                    height:
                      kiosk?.kioskScreen?.nfcPostions === "center"
                        ? height * 0.1
                        : height * 0.05,
                    width:
                      kiosk?.kioskScreen?.nfcPostions === "center"
                        ? height * 0.1
                        : height * 0.05,
                    transform: `rotate(${
                      arrowDirection[
                        kiosk?.kioskScreen?.nfcPostions || "center"
                      ]
                    })`,
                  }}
                />
              ) : (
                <Image
                  source={appImages.m2}
                  style={{
                    height: height * 0.1,
                    width: height * 0.15,
                  }}
                />
              )}

              <Spacer height={height * 0.01} />

              <Text
                style={{
                  color: primaryColor,
                  fontFamily: fontFamily.medium,
                  fontSize: fontSizes.f8,
                }}
              >
                {kiosk?.kioskScreen?.kioskUseNFC
                  ? "Please Tap your card"
                  : "Please Swipe or Insert your card"}
              </Text>
              <Spacer height={height * 0.01} />
            </>
          )}

          {!kiosk?.kioskStripeIntegration && (
            <>
              <Image
                resizeMode="contain"
                source={appImages.card}
                style={{
                  height: height * 0.1,
                  width: height * 0.15,
                }}
              />
              <Spacer height={height * 0.01} />
            </>
          )}
          {kiosk?.categoryQuickDonations?.length === 1 ? null : (
            <CustomButton
              onPress={onPress}
              buttonStyle={{ width: height * 0.1 }}
              title={"Enter Card Manually"}
              titleStyle={{ fontSize: fontSizes.f5 }}
            />
          )}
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

export default Loader;
