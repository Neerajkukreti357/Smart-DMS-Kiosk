import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { height, width } from "../../themes/spacing";

import CustomButton from "../customButton";
import Spacer from "../spacer";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { useSelector } from "react-redux";

const CommonModal = ({
  header,
  mainTxt,
  leftBtnTxt,
  rightBtnTxt,
  leftBtnFunc,
  rightBtnFunc,
  visible,
  onClose,
}) => {
  const { primaryColor } = useSelector((state) => state.persist);
  return (
    <Modal
      visible={visible}
      statusBarTranslucent={true}
      transparent={true}
      style={{ flex: 1 }}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={styles.modalBackground}
      >
        <View style={styles.activityIndicatorWrapper}>
          <Text
            style={{
              color: primaryColor,
              fontFamily: fontFamily.bold,
              fontSize: fontSizes.f10,
            }}
          >
            {header}
          </Text>
          <Spacer height={15} />
          <Text
            style={{
              color: primaryColor,
              fontFamily: fontFamily.medium,
              fontSize: fontSizes.f8,
              width: "90%",
              textAlign: "center",
            }}
          >
            {mainTxt}
          </Text>
          <Spacer height={height * 0.03} />

          <View style={styles.btnCont}>
            {leftBtnFunc && (
              <CustomButton
                title={leftBtnTxt}
                titleStyle={styles.btnTxt}
                buttonStyle={{ ...styles.btns, backgroundColor: primaryColor }}
                onPress={leftBtnFunc}
              />
            )}
            {rightBtnTxt && (
              <CustomButton
                title={rightBtnTxt}
                titleStyle={styles.btnTxt}
                buttonStyle={{ ...styles.btns, backgroundColor: primaryColor }}
                onPress={rightBtnFunc}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default CommonModal;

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
    padding: height * 0.01,
    width: height * 0.3,
  },
  btnCont: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: height * 0.25,
  },
  btns: {
    width: height * 0.1,
    height: height * 0.03,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: height * 0.02,
  },
  btnTxt: {
    color: colors.white,
    fontSizes: fontSizes.f14,
    fontFamily: fontFamily.medium,
  },
});
