import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { height, width } from "../../themes/spacing";

import { Calendar } from "react-native-calendars";
import CustomButton from "../customButton";
import CustomInput from "../customInput";
import Spacer from "../spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { useSelector } from "react-redux";
import { useState } from "react";

const PaymentFrequencyModal = ({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  visible,
  onClose,
  onSave,
  isStartToday,
  isLifeTime,
  setIsStartToday,
  setIsLifeTime,
}) => {
  const { primaryColor } = useSelector((state) => state.persist);

  const [commonState, setCommonState] = useState({
    showStartCalender: false,
    showEndCalender: false,
  });

  const { showStartCalender, showEndCalender } = commonState;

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
          <ScrollView
            style={{
              maxHeight: height * 0.3,
              backgroundColor: colors.bgColor,
            }}
          >
            <Text
              style={{
                color: primaryColor,
                fontFamily: fontFamily.bold,
                fontSize: fontSizes.f10,
                textAlign: "center",
              }}
            >
              Payment Frequency
            </Text>
            <Spacer height={height * 0.03} />

            <TouchableOpacity
              onPress={() => {
                setIsStartToday(!isStartToday);
              }}
              style={{ ...styles.btnCont, borderColor: primaryColor }}
            >
              <Text
                style={{
                  color: primaryColor,
                  fontFamily: fontFamily.medium,
                  fontSize: fontSizes.f8,
                }}
              >
                Start Today
              </Text>
              <Image
                tintColor={primaryColor}
                source={
                  isStartToday
                    ? appImages.checkBoxFill
                    : appImages.checkBoxEmpty
                }
                style={styles.img}
              />
            </TouchableOpacity>
            {!isStartToday && (
              <Pressable
                onPress={() => {
                  setCommonState({
                    ...commonState,
                    showStartCalender: !showStartCalender,
                  });
                }}
              >
                <CustomInput
                  label={"Start Date"}
                  placeholder={"Select Start Date"}
                  value={startDate}
                  editable={false}
                  inputStyle={{
                    borderColor: primaryColor,
                    color: primaryColor,
                    backgroundColor: colors.white,
                  }}
                />
                {showStartCalender && (
                  <Calendar
                    minDate={new Date().toISOString().split("T")[0]}
                    markedDates={{
                      [startDate]: {
                        selected: true,
                        selectedColor: primaryColor,
                      },
                    }}
                    onDayPress={(day) => {
                      setStartDate(day.dateString);
                      setCommonState({
                        ...commonState,
                        showStartCalender: false,
                      });
                      // handleDateChange(day.dateString);
                    }}
                  />
                )}
              </Pressable>
            )}

            <Spacer height={15} />

            <TouchableOpacity
              onPress={() => {
                setIsLifeTime(!isLifeTime);
              }}
              style={{ ...styles.btnCont, borderColor: primaryColor }}
            >
              <Text
                style={{
                  color: primaryColor,
                  fontFamily: fontFamily.medium,
                  fontSize: fontSizes.f8,
                }}
              >
                Life Time
              </Text>
              <Image
                tintColor={primaryColor}
                source={
                  isLifeTime ? appImages.checkBoxFill : appImages.checkBoxEmpty
                }
                style={styles.img}
              />
            </TouchableOpacity>
            {!isLifeTime && (
              <Pressable
                onPress={() => {
                  setCommonState({
                    ...commonState,
                    showEndCalender: !showEndCalender,
                  });
                }}
              >
                <CustomInput
                  label={"End Date"}
                  placeholder={"Select End Date"}
                  value={endDate}
                  editable={false}
                  inputStyle={{
                    borderColor: primaryColor,
                    color: primaryColor,
                    backgroundColor: colors.white,
                  }}
                />
                {showEndCalender && (
                  <Calendar
                    // minDate={new Date().toISOString().split("T")[0]}
                    minDate={
                      new Date(new Date().setDate(new Date().getDate() + 1))
                        .toISOString()
                        .split("T")[0]
                    }
                    markedDates={{
                      [endDate]: {
                        selected: true,
                        selectedColor: primaryColor,
                      },
                    }}
                    onDayPress={(day) => {
                      setEndDate(day.dateString);
                      setCommonState({
                        ...commonState,
                        showEndCalender: false,
                      });
                      // handleDateChange(day.dateString);
                    }}
                  />
                )}
              </Pressable>
            )}

            <Spacer height={height * 0.03} />

            <CustomButton
              title={"Save"}
              titleStyle={styles.btnTxt}
              buttonStyle={{ ...styles.btns, backgroundColor: primaryColor }}
              onPress={onSave}
            />
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default PaymentFrequencyModal;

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
    // alignItems: "center",
    justifyContent: "space-around",
    zIndex: 2,
    backgroundColor: colors.bgColor,
    padding: height * 0.01,
    width: height * 0.3,
  },
  btnCont: {
    flexDirection: "row",
    borderWidth: height * 0.001,
    borderRadius: height * 0.005,
    alignItems: "center",
    paddingVertical: height * 0.005,
    justifyContent: "space-around",
    width: height * 0.15,
  },
  btns: {
    width: height * 0.1,
    height: height * 0.03,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: height * 0.02,
    alignSelf: "center",
  },
  btnTxt: {
    color: colors.white,
    fontSizes: fontSizes.f14,
    fontFamily: fontFamily.medium,
  },
  img: {
    height: height * 0.02,
    width: height * 0.02,
  },
});
