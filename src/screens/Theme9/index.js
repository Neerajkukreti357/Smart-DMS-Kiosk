import {
  Keyboard,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Announcements from "../../components/announcements";
import CustomCarousal from "../../components/customCarousal";
import DonationCategories from "../../components/donationCategories";
import EventTickets from "../../components/eventTickets";
import FundRaising from "../../components/fundRaising";
import Header from "../../components/header";
import MakeADonation from "../../components/makeADonation";
import QuickDonation from "../../components/quickDonation";
import React from "react";
import Spacer from "../../components/spacer";
import { colors } from "../../themes/colors";
import { styles } from "./styles";
import { width } from "../../themes/spacing";

const Theme9 = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
      }}
    >
      <Header />
      <CustomCarousal />
    </View>
  );
};

export default Theme9;
