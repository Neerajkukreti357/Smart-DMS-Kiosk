import { height, width } from "../../themes/spacing";

import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 15,
    flexDirection: "row",
  },
  container2: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: height * 0.005,
  },
  tags: {
    borderWidth: height * 0.0015,
    borderRadius: height * 0.19,
    width: height * 0.11,
    height: height * 0.031,
    alignItems: "center",
    justifyContent: "center",
    // borderBlockColor: primaryColor,
  },
  text: {
    fontSize: fontSizes.f6,

    fontFamily: fontFamily.regular,
  },
  text2: {
    fontSize: fontSizes.f10,
    color: colors.secondaryColor,
    fontFamily: fontFamily.semiBold,
  },
  img: {
    width: height * 0.02,
    height: height * 0.02,
    borderRadius: 10,
  },
  detailContainer: {
    borderWidth: height * 0.0015,
    borderRadius: height * 0.01,

    padding: height * 0.01,
  },
  img2: {
    width: "100%",
    height: height * 0.2,
    borderRadius: height * 0.01,
    // flex: 1,
  },
  img3: {
    width: "95%",
    height: height * 0.4,
    // flex: 1,
  },
  slotContainer: {
    backgroundColor: colors.white,
    width: "30%",
    borderRadius: height * 0.01,
    gap: height * 0.01,
    paddingBottom: height * 0.01,
    borderWidth: height * 0.0015,
  },
  close: {
    paddingVertical: height * 0.001,
    paddingHorizontal: height * 0.008,
    alignSelf: "flex-start",
    backgroundColor: "#fee2e2",
    marginLeft: height * 0.01,
    borderRadius: height * 0.01,
  },
  box: {
    borderColor: "#FF0000",
    height: height * 0.06,
    width: height * 0.15,
    borderRadius: 5,
    borderWidth: height * 0.0015,
    justifyContent: "center",
    alignItems: "center",
  },
  selectDateText: {
    color: colors.black,
    fontFamily: fontFamily.medium,
    fontSize: fontSizes.f8,
  },
  dateText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSizes.f9,
  },
  calenderIcon: {
    height: height * 0.02,
    width: height * 0.02,
    alignSelf: "center",
  },
  dateContainer: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: colors.grey,
    borderRadius: 10,
    paddingHorizontal: width * 0.02,
    paddingVertical: 10,
    justifyContent: "space-around",
  },
});
