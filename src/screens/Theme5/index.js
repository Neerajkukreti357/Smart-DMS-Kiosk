import React, { useState } from "react";
import { View } from "react-native";

import Announcements from "../../components/announcements";
import DonationCategories from "../../components/donationCategories";
import Header from "../../components/header";
import QuickDonation from "../../components/quickDonation";
import Spacer from "../../components/spacer";
import { colors } from "../../themes/colors";
import { styles } from "./styles";
import { useSelector } from "react-redux";

const Theme5 = () => {
  const [showModal, setShowModal] = useState(false);
  const { hasQuickDonations, hasDonationCategories, hasAnnouncements } =
    useSelector((state) => state.global);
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
        {hasDonationCategories && (
          <View style={styles.container}>
            <DonationCategories descriptionLines={8} />
          </View>
        )}
        {!hasAnnouncements && (
          <View style={styles.container}>
            <Announcements />
          </View>
        )}
      </View>
      <Spacer />
      {hasQuickDonations && (
        <View
          style={{
            flexDirection: "row",
            flex: 0.6,
            marginHorizontal: 20,
            gap: 20,
            justifyContent: "center",
          }}
        >
          <View style={{ ...styles.container, flex: 0.36 }}>
            <QuickDonation />
          </View>
        </View>
      )}

      <Spacer />
      {/* <CustomModal
        isVisible={showModal}
        onClose={() => setShowModal(false)}
        message={"SUCCESS"}
      /> */}
      {/* <BottomBar /> */}
    </View>
  );
};

export default Theme5;
