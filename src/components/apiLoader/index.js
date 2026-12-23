import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import React from "react";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import { useSelector } from "react-redux";

const ApiLoader = () => {
  const { isApiLoading, mainLoad } = useSelector((state) => state?.global);
  const { primaryColor } = useSelector((state) => state?.persist);

  return (
    <>
      {isApiLoading || !mainLoad ? (
        <View style={styles.modalBackground}>
          <View style={styles.activityIndicatorWrapper}>
            <ActivityIndicator
              color={primaryColor || colors.primaryColor}
              size={80}
              animating={true}
            />
          </View>
        </View>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "space-around",
    position: "absolute",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    zIndex: 1,
  },
  activityIndicatorWrapper: {
    // height: 100,
    // width: 100,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 2,
    backgroundColor: colors.bgColor,
    padding: 30,
  },
});

export default ApiLoader;
