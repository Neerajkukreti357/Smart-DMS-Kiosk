import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useRef, useState } from "react";
import { height, width } from "../../themes/spacing";

import CustomButton from "../customButton";
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { useSelector } from "react-redux";

const EventTickets = ({
  renderStyle,
  isRow = true,
  buyButtonStyle,
  buyTitleStyle,
  mainStyle,
  leftArrowStyle,
  rightArrowStyle,
}) => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const data = ["1", "2", "3", "4", "5", "6"];
  const { primaryColor } = useSelector((state) => state.persist);

  const handleViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  };
  const onRightArrowPress = () => {
    if (currentIndex < data?.length - 1) {
      setCurrentIndex(currentIndex + 1);
      flatListRef?.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  const onLeftArrowPress = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      flatListRef?.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
    }
  };
  return (
    <View
      style={{
        flex: 1,
        ...mainStyle,
      }}
    >
      <Text
        style={{
          ...styles.text,
          color: colors.secondaryColor,
        }}
      >
        EVENT TICKETS
      </Text>

      <View
        style={{
          ...styles.container,
          gap: 10,
          flex: 1,
          justifyContent: "center",
        }}
      >
        <TouchableOpacity onPress={onLeftArrowPress}>
          <Image
            tintColor={primaryColor}
            resizeMode="contain"
            source={appImages.left}
            style={{ ...styles.img, ...leftArrowStyle }}
          />
        </TouchableOpacity>
        <FlatList
          ref={flatListRef}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          horizontal
          data={data}
          // pagingEnabled
          onViewableItemsChanged={handleViewableItemsChanged}
          ItemSeparatorComponent={() => (
            // renderStyle && <Spacer width={height * 0.01} />
            <Spacer width={height * 0.01} />
          )}
          renderItem={({ item }) => {
            return (
              <View style={{ ...styles.render, ...renderStyle }}>
                <Text
                  style={{
                    ...styles.text,
                    fontSize: fontSizes.f6,
                    fontFamily: fontFamily.medium,
                    color: primaryColor,
                  }}
                >
                  ANNUAL CHARITY GALA
                </Text>
                <Spacer height={4} />
                <Text
                  style={{
                    ...styles.text,
                    fontSize: fontSizes.f5,

                    fontFamily: fontFamily.light,
                    color: colors.secondaryColor,
                  }}
                >
                  12/12/2024
                </Text>
                <Spacer height={14} />

                <View
                  style={{
                    ...styles.container,
                    flexDirection: isRow ? "row" : "column",
                  }}
                >
                  <Text
                    style={{
                      ...styles.text,
                      color: colors.primaryColor,
                      fontFamily: fontFamily.semiBold,
                      fontSize: fontSizes.f15,
                    }}
                  >
                    $150
                  </Text>
                  <CustomButton
                    buttonStyle={{ ...styles.button, ...buyButtonStyle }}
                    title={"BUY TICKET"}
                    titleStyle={{ fontSize: fontSizes.f5, ...buyTitleStyle }}
                    theme={primaryColor}
                  />
                </View>
              </View>
            );
          }}
        />

        <TouchableOpacity onPress={onRightArrowPress}>
          <Image
            tintColor={primaryColor}
            resizeMode="contain"
            source={appImages.right}
            style={{ ...styles.img, ...rightArrowStyle }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EventTickets;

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
  img: {
    height: height * 0.025,
    width: height * 0.025,
  },
  render: {
    backgroundColor: colors.bgColor,
    padding: height * 0.01,
    borderRadius: height * 0.01,
    width: height * 0.2,
  },

  button: {
    width: height * 0.06,
    height: height * 0.026,
  },
});
