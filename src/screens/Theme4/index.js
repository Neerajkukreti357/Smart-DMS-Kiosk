import { Keyboard, Pressable, View } from "react-native";

import Header from "../../components/header";
import MakeADonation from "../../components/makeADonation";
import React from "react";
import Spacer from "../../components/spacer";
import { colors } from "../../themes/colors";
import { styles } from "./styles";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

const Theme4 = () => {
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

        <View style={styles.container}>
          <MakeADonation />
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default Theme4;
