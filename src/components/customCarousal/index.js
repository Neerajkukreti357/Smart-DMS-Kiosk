import { StyleSheet, Text, View } from "react-native";

import Carousel from "react-native-reanimated-carousel";
import FastImage from "react-native-fast-image";
import React from "react";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { height } from "../../themes/spacing";
import { useSelector } from "react-redux";
import { getImageUrl } from "../../helpers/commonFunctions";

const CustomCarousal = ({ data }) => {
  const kiosk = useSelector((state) => state.persist?.kiosk);

  return (
    <View style={{ flex: 1 }}>
      <Carousel
        autoPlayInterval={10000}
        data={kiosk?.addflairs}
        loop={true}
        autoPlay={true}
        pagingEnabled={true}
        snapEnabled={true}
        width={height}
        // style={styles.container}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: height * 0.13,
        }}
        renderItem={({ item }) => {
          return (
            <FastImage
              // resizeMode="contain"
              source={item ? getImageUrl(item) : appImages.dummyImage}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: height * 0.01,
              }}
            />
          );
        }}
      />
    </View>
  );
};

export default CustomCarousal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.red,
  },
});
