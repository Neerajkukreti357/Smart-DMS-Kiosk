import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Announcements from "../../components/announcements";
import DonationCategories from "../../components/donationCategories";
import DonationCategories2 from "../../components/donationCategories2";
import EventTickets from "../../components/eventTickets";
import FundRaising from "../../components/fundRaising";
import Header from "../../components/header";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import QuickDonation from "../../components/quickDonation";
import Spacer from "../../components/spacer";
import { View } from "react-native";
import { colors } from "../../themes/colors";
import { Config as envConfig } from "react-native-config";
import { height } from "../../themes/spacing";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { styles } from "./styles";

const Theme1 = () => {
  const dispatch = useDispatch();
  const { primaryColor, fundRaisingList, kiosk } = useSelector(
    (state) => state.persist
  );

  const {
    hasFundRaisings,
    hasEventTickets,
    hasQuickDonations,
    hasDonationCategories,
    hasAnnouncements,
  } = useSelector((state) => state.global);

  // const fundRaisingList = [];
  // const kiosk = {
  //   kioskQuickDonations: [],
  // };

  // const callFundRaiserApi = (offset = 0, limit = 10) => {
  //   const data = {
  //     limit,
  //     offset,
  //   };
  //   managerApiCall(
  //     campaignList,
  //     data,
  //     (res, payload) => {
  //       const list = res?.data?.list || [];
  //       const total = res?.data?.paginationData?.totalCount || 0;
  //       setTotalCount(total);
  //       if (payload?.offset == 0) {
  //         dispatch(setFundRaisingList(list));
  //       } else {
  //         dispatch(setFundRaisingList([...fundRaisingList, ...list]));
  //       }
  //     },
  //     () => {}
  //   );
  // };

  // useEffect(() => {
  //   callFundRaiserApi();
  // },[]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
      }}
    >
      <Header />
      <KeyboardAwareScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Spacer />

        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 20,
            gap: 20,
            flex: 1,
          }}
        >
          <View style={{ flex: 1, gap: 10 }}>
            {hasDonationCategories && (
              <View
                style={[
                  styles.container,
                  {
                    // flex: 0.5,
                  },
                ]}
              >
                {hasFundRaisings ? (
                  <DonationCategories
                    renderStyle={{
                      height: height * 0.2,
                      width: height * 0.175,
                    }}
                    descriptionLines={8}
                  />
                ) : (
                  <DonationCategories2
                    renderStyle={{
                      height: height * 0.2,
                      width: height * 0.16,
                    }}
                    descriptionLines={8}
                  />
                )}
              </View>
            )}
            <View
              style={{
                flexDirection: "row",
                flex: hasFundRaisings ? 1 : 0,
                // height: height * 0.2,
              }}
            >
              {!hasEventTickets && (
                <View
                  style={[
                    styles.container,
                    { flex: hasFundRaisings ? 0.6 : 1 },
                  ]}
                >
                  <EventTickets />
                </View>
              )}
              {hasFundRaisings && (
                <View style={styles.container}>
                  <FundRaising />
                </View>
              )}
            </View>
          </View>
          <View
            style={{
              flex: 0.6,
              gap: 10,
              flexDirection: "column",
            }}
          >
            {hasAnnouncements && (
              <View
                style={{
                  ...styles.container,
                  height: height * 0.25,
                }}
              >
                <Announcements />
              </View>
            )}
            {(kiosk?.kioskQuickDonations?.length > 0 ||
              fundRaisingList?.length > 0) && (
              <View
                style={{
                  flexDirection: "row",
                  gap: 20,
                  flex: 1,
                }}
              >
                {hasQuickDonations && (
                  <View style={[styles.container, {}]}>
                    <QuickDonation />
                  </View>
                )}
              </View>
            )}
          </View>
        </View>
        <Spacer />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default Theme1;
