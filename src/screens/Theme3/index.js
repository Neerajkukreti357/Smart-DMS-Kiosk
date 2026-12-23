import { SafeAreaView, StyleSheet, Text, View } from "react-native";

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
import { width } from "../../themes/spacing";

const Theme3 = () => {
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
          {hasDonationCategories && (
            <View style={{ ...styles.container, flex: 0.9 }}>
              <DonationCategories descriptionLines={3} />
            </View>
          )}
          {hasQuickDonations && (
            <View style={styles.container}>
              <QuickDonation />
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

export default Theme3;
