import {
  FlatList,
  Image,
  ScrollView,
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

const DonationCategories2 = ({
  mainStyle,
  renderStyle,
  descriptionStyle,
  descriptionLines,
  centerTitle = false,
}) => {
  const dispatch = useDispatch();

  const [getCategory] = useGetCategoryMutation();

  const { primaryColor, kioskCategory } = useSelector((state) => state.persist);

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const groupData = (data, itemsPerColumn = 2) => {
    const grouped = [];
    for (let i = 0; i < data.length; i += itemsPerColumn) {
      grouped.push(data.slice(i, i + itemsPerColumn));
    }
    return grouped;
  };

  const groupedData = groupData(kioskCategory, 2);

  const handleViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  };

  const onRightArrowPress = () => {
    if (currentIndex < groupedData?.length - 1) {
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
  const data = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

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

      {kioskCategory?.length > 0 ? (
        <View
          style={{
            ...styles.container,
            gap: 10,
            justifyContent: "center",
            flex: 1,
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

          {/* <ScrollView
            ref={flatListRef}
            horizontal
            bounces={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ flexDirection: "row" }} // Arrange items in a row
          > */}
          {/* <View
            style={{
              flexWrap: "wrap",
              gap: height * 0.005,
              // alignItems: "center",
              padding: height * 0.005,
              backgroundColor: "red",
            }}
          > */}
          {/* {kioskCategory.map((item, index) => (
                <>
                  <View
                    key={index}
                    style={{
                      ...styles.render,
                      ...renderStyle,
                      marginRight:
                        index === data?.length - 1 ? 0 : height * 0.02,
                    }}
                  >
                    <FastImage
                      source={getImageUrl(item?.categoryImage)}
                      style={styles.img2}
                      resizeMode="cover"
                    />
                    <Spacer height={height * 0.005} />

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
                    <Spacer height={height * 0.005} />

                    <Text
                      numberOfLines={2}
                      style={{
                        ...styles.text,
                        fontSize: fontSizes.f5,
                        fontFamily: fontFamily.light,
                        textAlign: "center",
                        color: colors.secondaryColor,
                        ...descriptionStyle,
                      }}
                    >
                      {striptags(item?.categoryDescription)}
                    </Text>
                    <Spacer height={height * 0.005} />

                    <View style={{ marginTop: "auto" }}>
                      <CustomButton
                        onPress={() => {
                          navigate(routesConstants.slotwithDates, {
                            detail: item,
                          });
                        }}
                        buttonStyle={styles.button}
                        title={"DONATE NOW"}
                        titleStyle={{ fontSize: fontSizes.f5 }}
                      />
                    </View>
                  </View>
                </>
              ))} */}

          <FlatList
            ref={flatListRef}
            horizontal
            bounces={false}
            showsHorizontalScrollIndicator={false}
            data={groupedData}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item: columnItems, index }) => {
              return (
                <View
                  style={{
                    flexDirection: "column",
                    marginRight: height * 0.02,
                  }}
                >
                  {columnItems.map((item, index) => (
                    <View
                      key={index}
                      style={{ ...styles.render, ...renderStyle }}
                    >
                      <FastImage
                        source={getImageUrl(item?.categoryImage)}
                        style={styles.img2}
                        resizeMode="cover"
                      />
                      <Spacer height={height * 0.005} />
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
                      <Spacer height={height * 0.005} />
                      <Text
                        numberOfLines={2}
                        style={{
                          ...styles.text,
                          fontSize: fontSizes.f5,
                          fontFamily: fontFamily.light,
                          textAlign: "center",
                          color: colors.secondaryColor,
                          ...descriptionStyle,
                        }}
                      >
                        {striptags(item?.categoryDescription)}
                      </Text>
                      <Spacer height={height * 0.005} />
                      <CustomButton
                        onPress={() =>
                          navigate(routesConstants.slotwithDates, {
                            detail: item,
                          })
                        }
                        buttonStyle={styles.button}
                        title={"DONATE NOW"}
                        titleStyle={{ fontSize: fontSizes.f5 }}
                      />
                    </View>
                  ))}
                </View>
              );
            }}
            onViewableItemsChanged={handleViewableItemsChanged}
          />
          {/* </View> */}
          {/* </ScrollView> */}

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

export default DonationCategories2;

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
    paddingVertical: height * 0.01,
    borderRadius: height * 0.01,
    alignItems: "center",
    width: height * 0.185,
    // gap: height * 0.008,
    height: height * 0.125,
    justifyContent: "center",
    marginTop: height * 0.01,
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
