import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { height, width } from "../../themes/spacing";

import Announcements from "../../components/announcements";
import DonationCategories from "../../components/donationCategories";
import EventTickets from "../../components/eventTickets";
import FundRaising from "../../components/fundRaising";
import Header from "../../components/header";
import QuickDonation from "../../components/quickDonation";
import React from "react";
import Spacer from "../../components/spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { styles } from "./styles";
import { useSelector } from "react-redux";

const Theme6 = () => {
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
            <View style={{ ...styles.container, flex: 2, paddingTop: 5 }}>
              <QuickDonation />
            </View>
          )}

          {hasDonationCategories && (
            <View style={{ ...styles.container, flex: 1.5, paddingTop: 5 }}>
              <DonationCategories centerTitle={true} descriptionLines={2} />
            </View>
          )}
          {!hasEventTickets && (
            <View style={{ ...styles.container, flex: 1, paddingTop: 5 }}>
              <EventTickets />
            </View>
          )}
        </View>
        <View style={{ flex: 1, gap: 0 }}>
          {!hasAnnouncements && (
            <View style={{ ...styles.container }}>
              <Announcements />
            </View>
          )}
          <View style={{ flex: 0.7 }}>
            <Image
              resizeMode="contain"
              source={appImages.dummyImage}
              style={{ height: "100%", width: "100%", borderRadius: 10 }}
            />
          </View>

          <View style={{ flex: 0.7 }}>
            <Image
              resizeMode="contain"
              source={appImages.dummyImage2}
              style={{ height: "100%", width: "100%", borderRadius: 10 }}
            />
          </View>
          {hasFundRaisings && (
            <View style={styles.container}>
              <FundRaising />
            </View>
          )}
        </View>
      </View>

      <Spacer />
    </View>
  );
};

export default Theme6;
