import { Image, StyleSheet, Text, View } from "react-native";
import {
  getImageUrl,
  primaryColor,
  setLoaderOff,
  setLoaderOn,
} from "../../helpers/commonFunctions";

import CustomButton from "../customButton";
import React from "react";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { height } from "../../themes/spacing";
import { navigate } from "../../navigations/navigationServices";
import { routesConstants } from "../../navigations/routeConstants";
import { useSelector } from "react-redux";

const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";
const Header = ({ showSubscibe = true }) => {
  const { primaryColor, kiosk } = useSelector((state) => state.persist);

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Image
          // tintColor={primaryColor}
          resizeMode="contain"
          source={getImageUrl(kiosk?.landingPageLogo)}
          style={styles.logo}
        />
        <Text
          style={{
            fontFamily: fontFamily.headerFont,
            // fontFamily: fontFamily.headerFont,
            fontSize: fontSizes.f12,
            color: primaryColor,
          }}
        >
          {orgName}
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: height * 0.03,
        }}
      >
        {kiosk?.subscribeNewsLetter && showSubscibe && (
          <CustomButton
            // onPress={() => setLoaderOn(true)}
            onPress={() => navigate(routesConstants.newsLetter)}
            title={"SUBSCRIBE"}
            theme={primaryColor}
          />
        )}
        <View style={{ alignItems: "center" }}>
          <Image
            // tintColor={primaryColor}
            resizeMode="contain"
            source={appImages.appLogo}
            style={{
              height: height * 0.03,
              width: height * 0.03,
            }}
          />
          <Text
            style={{
              fontFamily: fontFamily.bold,
              fontSize: fontSizes.f6,
              color: primaryColor,
            }}
          >
            Powered by SmartDMS
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  logo: {
    height: height * 0.045,
    width: height * 0.18,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  headerText: {
    height: height * 0.045,
    width: height * 0.15,
  },
});
