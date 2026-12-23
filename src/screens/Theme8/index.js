import { Image, View } from "react-native";

import Announcements from "../../components/announcements";
import DonationCategories2 from "../../components/donationCategories2";
import Header from "../../components/header";
import QuickDonation from "../../components/quickDonation";
import React from "react";
import Spacer from "../../components/spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { styles } from "./styles";
import { useSelector } from "react-redux";
import { width } from "../../themes/spacing";

const Theme8 = () => {
  const {
    hasFundRaisings,
    hasEventTickets,
    hasQuickDonations,
    hasDonationCategories,
    hasAnnouncements,
  } = useSelector((state) => state.global);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
      }}
    >
      <Header />
      <Spacer />

      <View
        style={{ flexDirection: "row", flex: 1, marginHorizontal: 20, gap: 20 }}
      >
        <View style={{ flex: 1, gap: 10 }}>
          {hasQuickDonations && (
            <View style={{ ...styles.container, flex: 1, paddingTop: 5 }}>
              <QuickDonation />
            </View>
          )}
          {hasDonationCategories && (
            <View style={{ ...styles.container, flex: 1.8, paddingTop: 5 }}>
              <DonationCategories2 centerTitle={true} />
            </View>
          )}
        </View>
        <View style={{ flex: 1, gap: 10 }}>
          {!hasAnnouncements && (
            <View style={{ ...styles.container }}>
              <Announcements />
            </View>
          )}
          <View style={{ flex: 0.5 }}>
            <Image
              resizeMode="contain"
              source={appImages.dummyImage2}
              style={{ height: "100%", width: "100%", borderRadius: 10 }}
            />
          </View>
          <View style={{ flex: 0.5 }}>
            <Image
              resizeMode="contain"
              source={appImages.dummyImage}
              style={{ height: "100%", width: "100%", borderRadius: 10 }}
            />
          </View>
          <View style={{ flex: 0.5 }}>
            <Image
              resizeMode="contain"
              source={appImages.dummyImage2}
              style={{ height: "100%", width: "100%", borderRadius: 10 }}
            />
          </View>
        </View>
      </View>

      <Spacer />
    </View>
  );
};

export default Theme8;
