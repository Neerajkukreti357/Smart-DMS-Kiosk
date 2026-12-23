import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Carousel from "react-native-reanimated-carousel";
import FastImage from "react-native-fast-image";
import RenderHTML from "react-native-render-html";
import { Config as envConfig } from "react-native-config";
import striptags from "striptags";
import Spacer from "../../components/spacer";
import CustomButton from "../../components/customButton";
import { appImages } from "../../themes/appImages";
import fontSizes from "../../themes/fontSizes";
import { fontFamily } from "../../assets/fontFamily";
import { height, width } from "../../themes/spacing";
import { colors } from "../../themes/colors";
import { useGetCategoryMutation } from "../../redux/services/auth";
import { getImageUrl } from "../../helpers/commonFunctions";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { setKioskCategory } from "../../redux/slices/persistedSlice";
import Header from "../../components/header";
import BackHeader from "../../components/backHeader";
import { navigate } from "../../navigations/navigationServices";
import { routesConstants } from "../../navigations/routeConstants";

const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";

const AllDonationCategories = () => {
  const dispatch = useDispatch();

  const [getCategory] = useGetCategoryMutation();

  const { primaryColor, kioskCategory } = useSelector((state) => state.persist);

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  };

  const onRightArrowPress = () => {
    if (currentIndex < kioskCategory?.length - 1) {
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
    });
  }, []);

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Header />
      <View style={styles.container}>
        <BackHeader />
        <Text
          style={{
            ...styles.text,
            color: colors.secondaryColor,
          }}
        >
          DONATION CATEGORIES
        </Text>
      </View>

      <FlatList
        ref={flatListRef}
        bounces={false}
        key={`_`}
        numColumns={3}
        showsHorizontalScrollIndicator={false}
        // horizontal
        contentContainerStyle={{ paddingHorizontal: 30 }}
        data={kioskCategory}
        ListEmptyComponent={() => {
          return (
            <View style={styles.noData}>
              <Text style={styles.noDataTxt}>No Data Found.</Text>
            </View>
          );
        }}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        onViewableItemsChanged={handleViewableItemsChanged}
        ItemSeparatorComponent={() => <Spacer width={width * 0.01} />}
        renderItem={({ item }) => {
          return (
            <View style={{ ...styles.render }}>
              <FastImage
                source={getImageUrl(item?.categoryImage)}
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
                // numberOfLines={descriptionLines}
                style={{
                  fontSize: fontSizes.f5,
                  fontFamily: fontFamily.light,
                  textAlign: "center",
                  color: colors.secondaryColor,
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

      {/* <TouchableOpacity onPress={onRightArrowPress}>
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
      )} */}
    </View>
  );
};

export default AllDonationCategories;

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
  img: {
    height: height * 0.025,
    width: height * 0.025,
  },
  render: {
    backgroundColor: colors.bgColor,
    padding: height * 0.01,
    borderRadius: height * 0.01,
    alignItems: "center",
    // width: height * 0.185,
    width: height * 0.3,
    marginVertical: 10,
    // gap: height * 0.005,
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
    height: width * 0.7,
  },
  noDataTxt: {
    fontSize: fontSizes.f12,
    color: "black",
    fontFamily: fontFamily.semiBold,
  },
});
