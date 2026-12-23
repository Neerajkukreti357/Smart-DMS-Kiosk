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

import Spacer from "../spacer";
import { colors } from "../../themes/colors";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { setHasAnnoucements } from "../../redux/slices/globalSlice";
import { useGetAnnouncementsMutation } from "../../redux/services/auth";

const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";

const Announcements = ({}) => {
  const { primaryColor } = useSelector((state) => state.persist);
  const flatListRef = useRef(null);
  const [data, setData] = useState([]);
  const limit = 10;
  const dispatch = useDispatch();

  const [getAnnouncements] = useGetAnnouncementsMutation();

  useEffect(() => {
    managerApiCall(
      getAnnouncements,
      { offset: 0, limit: limit, name: orgName },
      (res) => {
        setData(res?.data?.list);
        if (res?.data?.list.length == 0) {
          // dispatch(setHasAnnoucements(false));
        }
      }
    );
  }, []);

  const handleFetchMore = () => {};

  return (
    <View
      style={{
        flex: 1,
        gap: 10,
      }}
    >
      <Text
        style={{
          ...styles.text,
          color: colors.secondaryColor,
        }}
      >
        ANNOUNCEMENTS
      </Text>
      {data?.length > 0 ? (
        <FlatList
          bounces={false}
          showsVerticalScrollIndicator={false}
          data={[1]}
          onEndReached={handleFetchMore}
          onEndReachedThreshold={0.8}
          ItemSeparatorComponent={() => <Spacer width={width * 0.01} />}
          renderItem={({ item }) => {
            // console.log("res======", item);

            return (
              <View style={styles.render}>
                <Text
                  style={{
                    ...styles.text,
                    fontSize: fontSizes.f8,
                    fontFamily: fontFamily.medium,
                    color: primaryColor,
                  }}
                >
                  Request For Pledge Fulfillment
                </Text>
                <Text
                  style={{
                    ...styles.text,
                    fontSize: fontSizes.f7,

                    fontFamily: fontFamily.medium,
                    color: colors.secondaryColor,
                  }}
                >
                  Assalamu Alaikum ICBC Community As we approach year-end, we
                  kindly remind all donors and members to fulfill their pledges
                  before December 31st to help sustain the house of Allah and
                  support ICBC’s operations.
                </Text>
                <Text
                  style={{
                    ...styles.text,
                    fontSize: fontSizes.f5,

                    fontFamily: fontFamily.light,
                    color: colors.secondaryColor,
                    textAlign: "right",
                  }}
                >
                  11/28/2025
                </Text>
              </View>
            );
          }}
        />
      ) : (
        <View style={styles.noData}>
          <Text style={styles.noDataTxt}>No Data Found.</Text>
        </View>
      )}
    </View>
  );
};

export default Announcements;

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

  render: {
    backgroundColor: colors.bgColor,
    padding: height * 0.01,
    borderRadius: height * 0.01,
    gap: height * 0.01,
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
