import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import React from "react";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { goBack } from "../../navigations/navigationServices";
import { height } from "../../themes/spacing";

const BackHeader = () => {
  return (
    <Pressable onPress={() => goBack()} style={styles.container}>
      <Image
        tintColor={colors.secondaryColor}
        resizeMode="contain"
        source={appImages.back}
        style={styles.img}
      />
      <Text style={styles.text}>Back</Text>
    </Pressable>
  );
};

export default BackHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  img: {
    height: height * 0.012,
    width: height * 0.012,
  },
  text: {
    fontSize: fontSizes.f7,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
    color: colors.secondaryColor,
  },
});
