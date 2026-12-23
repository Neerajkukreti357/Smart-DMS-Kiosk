import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { height, width } from "../../themes/spacing";
import { useDispatch, useSelector } from "react-redux";

import Carousel from "react-native-reanimated-carousel";
import CustomButton from "../customButton";
import FastImage from "react-native-fast-image";
import { IMAGE_URL } from "../../redux/services";
import RenderHTML from "react-native-render-html";
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { getImageUrl } from "../../helpers/commonFunctions";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { navigate } from "../../navigations/navigationServices";
import { routesConstants } from "../../navigations/routeConstants";
import { setHasDonationCategories } from "../../redux/slices/globalSlice";
import { setKioskCategory } from "../../redux/slices/persistedSlice";
import striptags from "striptags";
import { useGetCategoryMutation } from "../../redux/services/auth";

const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";

const DonationCategories = ({
  mainStyle,
  renderStyle,
  descriptionStyle,
  descriptionLines,
  centerTitle = false,
  onDonatePress,
  data,
}) => {
  const dispatch = useDispatch();

  const [getCategory] = useGetCategoryMutation();

  const { primaryColor, kioskCategory } = useSelector((state) => state.persist);

  const maxItemsToShow = 6; // only show first 5 items

  const displayData = kioskCategory?.slice(0, maxItemsToShow);

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  };

  const onRightArrowPress = () => {
    if (currentIndex < displayData?.length - 2) {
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

  useEffect(() => {
    managerApiCall(getCategory, orgName, (res) => {
      dispatch(setKioskCategory(res?.data));
      if (res?.data?.length == 0) {
        dispatch(setHasDonationCategories(false));
      }
    });
  }, []);

  return (
    <View
      style={{
        flex: 1,
        ...mainStyle,
      }}
    >
      <View style={styles.container}>
        {centerTitle && <View style={{ flex: 0.2 }} />}
        <Text
          style={{
            ...styles.text,
            color: colors.secondaryColor,
          }}
        >
          DONATION CATEGORIES
        </Text>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => navigate(routesConstants.allDonationCategories)}
        >
          <Text
            style={{
              ...styles.text,
              fontSize: fontSizes.f8,
              color: colors.secondaryColor,
            }}
          >
            VIEW ALL
          </Text>
        </TouchableOpacity>
      </View>
      {/* <Spacer height={height * 0.02} /> */}

      {displayData?.length > 0 ? (
        <View
          style={{
            ...styles.container,
            gap: 10,
            justifyContent: "center",
            flex: 1,
            // marginTop: height * 0.03,
          }}
        >
          <TouchableOpacity onPress={onLeftArrowPress}>
            <Image
              tintColor={primaryColor}
              resizeMode="contain"
              source={appImages.left}
              style={styles.img}
            />
          </TouchableOpacity>

          <FlatList
            ref={flatListRef}
            bounces={false}
            showsHorizontalScrollIndicator={false}
            horizontal
            data={displayData}
            onViewableItemsChanged={handleViewableItemsChanged}
            ItemSeparatorComponent={() => <Spacer width={width * 0.01} />}
            renderItem={({ item }) => {
              return (
                <View style={{ ...styles.render, ...renderStyle }}>
                  <FastImage
                    source={appImages.appLogo}
                    // source={getImageUrl(item?.categoryImage)}
                    style={styles.img2}
                    resizeMode="cover"
                  />
                  <Text
                    style={{
                      ...styles.text,
                      fontSize: fontSizes.f7,
                      fontFamily: fontFamily.medium,
                      color: primaryColor,
                    }}
                  >
                    {item?.categoryName}
                  </Text>
                  <Text
                    numberOfLines={descriptionLines}
                    style={{
                      ...styles.text,
                      fontSize: fontSizes.f5,
                      fontFamily: fontFamily.light,
                      textAlign: "center",
                      color: colors.secondaryColor,
                      ...descriptionStyle,
                    }}
                  >
                    {/* {item?.categoryDescription}{" "} */}
                    {striptags(item?.categoryDescription)}
                  </Text>

                  <View
                    style={{
                      // flex: 1,
                      marginTop: "auto",
                    }}
                  >
                    <CustomButton
                      onPress={() => {
                        navigate(routesConstants.slotwithDates, {
                          detail: item,
                        });
                      }}
                      buttonStyle={styles.button}
                      title={"DONATE NOW"}
                      titleStyle={{ fontSize: fontSizes.f5 }}
                      // theme={primaryColor}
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
              style={styles.img}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.noData}>
          <Text style={styles.noDataTxt}>No Data Found.</Text>
        </View>
      )}
    </View>
  );
};

export default DonationCategories;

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
    alignItems: "center",
    width: height * 0.185,
    gap: height * 0.005,
    // height: 500,
  },
  img2: {
    height: 50,
    width: 50,
    borderRadius: 50,
    borderWidth: 1.5,
  },
  button: {
    width: height * 0.08,
    height: height * 0.03,
  },
  noData: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  noDataTxt: {
    fontSize: fontSizes.f12,
    color: "black",
    fontFamily: fontFamily.semiBold,
  },
});
