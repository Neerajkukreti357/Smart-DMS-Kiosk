import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { height, width } from "../../themes/spacing";

import Announcements from "../../components/announcements";
import DonationCategories from "../../components/donationCategories";
import EventTickets from "../../components/eventTickets";
import FundRaising from "../../components/fundRaising";
import Header from "../../components/header";
import QuickDonation from "../../components/quickDonation";
import React from "react";
import Spacer from "../../components/spacer";
import { colors } from "../../themes/colors";
import { styles } from "./styles";
import { useSelector } from "react-redux";

const Theme2 = () => {
  const { hasQuickDonations, hasDonationCategories, hasAnnouncements } =
    useSelector((state) => state.global);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
        // alignItems: 'center',
        // justifyContent: 'center',
      }}
    >
      <Header />
      <Spacer />

      <View
        style={{ flexDirection: "row", flex: 1, marginHorizontal: 20, gap: 20 }}
      >
        <View style={{ flex: 1, gap: 10 }}>
          {hasQuickDonations && (
            <View style={[styles.container, { flex: 0.8 }]}>
              <QuickDonation />
            </View>
          )}
          {hasDonationCategories && (
            <View style={{ ...styles.container }}>
              <DonationCategories
                renderStyle={{ height: height * 0.2, width: height * 0.175 }}
                descriptionLines={3}
              />
            </View>
          )}
        </View>
        {hasAnnouncements && (
          <View style={[styles.container, { flex: 0.6 }]}>
            <Announcements />
          </View>
        )}
      </View>

      <Spacer />
    </View>
  );
};

export default Theme2;
