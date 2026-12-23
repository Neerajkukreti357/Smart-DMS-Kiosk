import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";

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
import fontSizes from "../../themes/fontSizes";
import { styles } from "./styles";
import { useSelector } from "react-redux";
import { width } from "../../themes/spacing";

const Theme7 = () => {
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
              <DonationCategories descriptionLines={2} />
            </View>
          )}
        </View>
        <View style={{ flex: 1, gap: 10 }}>
          {!hasAnnouncements && (
            <View style={{ ...styles.container }}>
              <Announcements />
            </View>
          )}
          <View style={{ flexDirection: "row", flex: 1.8, gap: 10 }}>
            {!hasEventTickets && (
              <View style={{ ...styles.container, flex: 1 }}>
                <EventTickets
                  isRow={false}
                  renderStyle={styles.render}
                  buyButtonStyle={styles.buyButtonStyle}
                  buyTitleStyle={{ fontSize: fontSizes.f4 }}
                  leftArrowStyle={styles.arrow}
                  rightArrowStyle={styles.arrow}
                />
              </View>
            )}
            {hasFundRaisings && (
              <View style={styles.container}>
                <FundRaising
                  renderStyle={styles.fundRender}
                  buildingFontSize={fontSizes.f7}
                  timeRemaining={false}
                  data={["1", "2", "3", "4"]}
                />
              </View>
            )}
          </View>

          {}
          <View style={{ flex: 0.9 }}>
            <Image
              resizeMode="contain"
              source={appImages.dummyImage}
              style={{ height: "100%", width: "100%", borderRadius: 10 }}
            />
          </View>
          <View style={{ flex: 0.9 }}>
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

export default Theme7;
