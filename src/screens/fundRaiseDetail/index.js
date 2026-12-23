import {
  Image,
  ImageBackground,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import Video, { VideoRef } from "react-native-video";
import { eventTimeStatus, getImageUrl } from "../../helpers/commonFunctions";
import { height, width } from "../../themes/spacing";
import {
  useCampaignDetailMutation,
  useUserCampaignDetailMutation,
} from "../../redux/services/auth";

import BackHeader from "../../components/backHeader";
import CreatePledgeModal from "../../components/createPledgeModal";
import CustomButton from "../../components/customButton";
import CustomModal from "../../components/customModal";
import DonatePledgeModal from "../../components/donatePledgeModal";
import FastImage from "react-native-fast-image";
import FundRaiseModal from "../../components/fundRaiseModal";
import Header from "../../components/header";
import RenderHTML from "react-native-render-html";
import Spacer from "../../components/spacer";
import { appImages } from "../../themes/appImages";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { styles } from "./styles";
import { useFocusEffect } from "@react-navigation/native";
import { useSelector } from "react-redux";

const FundRaiseDetail = ({ route }) => {
  const detail = route?.params?.detail;

  const [campaignDetail] = useCampaignDetailMutation();
  const [userCampaignDetail] = useUserCampaignDetailMutation();

  const { primaryColor } = useSelector((state) => state.persist);
  const [commonState, setCommonState] = useState({
    fundRaiseDetail: null,
    playVideo: false,
    donateModal: false,
    paymentModal: false,
    email: "",
    pledgeModal: false,
    donatePledgeModal: false,
    pledgeData: null,
    hasPledge: false,
  });
  const {
    fundRaiseDetail,
    playVideo,
    donateModal,
    paymentModal,
    email,
    pledgeModal,
    donatePledgeModal,
    pledgeData,
    hasPledge,
  } = commonState;

  const handleDonate = (isPledge) => {
    managerApiCall(
      userCampaignDetail,
      { campaignId: fundRaiseDetail?._id, email: email },
      (res) => {
        if (isPledge) {
          if (res?.data?.isPledgePending) {
            setCommonState({
              ...commonState,
              donateModal: false,
              donatePledgeModal: true,
              pledgeData: res?.data?.checkPledge,
            });
          } else {
            setCommonState({
              ...commonState,
              donateModal: false,
              pledgeModal: true,
            });
          }
        } else {
          if (res?.data?.isPledgePending) {
            ShowAlertMessage("Pledge is pending.", popTypes.error);
          } else {
            setCommonState({
              ...commonState,
              donateModal: false,
              paymentModal: true,
            });
          }
        }
      },
      () => {}
    );
  };

  useFocusEffect(
    React.useCallback(() => {
      managerApiCall(
        campaignDetail,
        detail?._id,
        (res) => {
          setCommonState({
            ...commonState,
            fundRaiseDetail: res?.data[0],
            hasPledge: res?.data[0]?.isKioskPledge,
          });
        },
        () => {}
      );

      return () => {
        setCommonState({
          ...commonState,
          fundRaiseDetail: null,
          playVideo: false,
        });
      };
    }, [])
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgColor,
      }}
    >
      <Header />
      <Spacer height={height * 0.01} />

      <ScrollView>
        <View style={{ paddingHorizontal: height * 0.01 }}>
          <BackHeader />
        </View>
        <Spacer height={height * 0.01} />
        <ImageBackground
          source={getImageUrl(fundRaiseDetail?.image)}
          // source={appImages.dummyImage2}
          style={{
            height: height * 0.25,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: primaryColor,
          }}
          imageStyle={{
            opacity: 0.3,
          }}
        >
          <View style={styles.row}>
            <View
              style={{
                width: height * 0.5,
              }}
            >
              <Text
                style={[
                  styles.text,
                  {
                    fontSize: fontSizes.f14,
                    fontFamily: fontFamily.bold,
                    color: colors.white,
                  },
                ]}
              >
                {fundRaiseDetail?.name}
              </Text>
              {/* <Text
                style={[
                  styles.text,
                  { fontSize: fontSizes.f10, fontFamily: fontFamily.regular },
                ]}
              >
                {fundRaiseDetail?.objective}
              </Text> */}
              <RenderHTML
                contentWidth={width}
                source={{ html: fundRaiseDetail?.objective }}
                tagsStyles={{
                  p: {
                    ...styles.htmlText,
                    // color: primaryColor,
                  },
                  li: {
                    ...styles.htmlText,
                    // color: primaryColor,
                  },
                  ol: {
                    ...styles.htmlText,
                    // color: primaryColor,
                  },
                }}
                renderersProps={{
                  ol: {
                    markerTextStyle: {
                      ...styles.htmlText,
                      // top: height * 0.0001,
                      // color: primaryColor,
                    },
                  },
                  ul: {
                    markerTextStyle: {
                      ...styles.htmlText,
                      // color: primaryColor,
                    },
                  },
                }}
              />
            </View>
            <View style={styles.container}>
              <View style={[styles.row, { gap: height * 0.05 }]}>
                <View>
                  <Image
                    tintColor={primaryColor}
                    source={appImages.raised}
                    style={styles.img}
                  />
                  <Text
                    style={[
                      styles.text,
                      {
                        fontSize: fontSizes.f10,
                        color: primaryColor,
                      },
                    ]}
                  >
                    $
                    {Number.isInteger(fundRaiseDetail?.receivedAmount)
                      ? fundRaiseDetail?.receivedAmount
                      : fundRaiseDetail?.receivedAmount.toFixed(2)}
                  </Text>
                  <Text
                    style={[
                      styles.text,
                      {
                        fontSize: fontSizes.f10,
                        color: primaryColor,
                        fontFamily: fontFamily.light,
                      },
                    ]}
                  >
                    Raised
                  </Text>
                </View>
                <View>
                  <Image
                    tintColor={primaryColor}
                    source={appImages.donation}
                    style={styles.img}
                  />
                  <Text
                    style={[
                      styles.text,
                      {
                        fontSize: fontSizes.f10,
                        color: primaryColor,
                      },
                    ]}
                  >
                    {fundRaiseDetail?.totalDonor}
                  </Text>
                  <Text
                    style={[
                      styles.text,
                      {
                        fontSize: fontSizes.f10,
                        color: primaryColor,
                        fontFamily: fontFamily.light,
                      },
                    ]}
                  >
                    Donations
                  </Text>
                </View>
                <View>
                  <Image
                    tintColor={primaryColor}
                    source={appImages.goal}
                    style={styles.img}
                  />
                  <Text
                    style={[
                      styles.text,
                      {
                        fontSize: fontSizes.f10,
                        color: primaryColor,
                      },
                    ]}
                  >
                    ${fundRaiseDetail?.goalAmount}
                  </Text>
                  <Text
                    style={[
                      styles.text,
                      {
                        fontSize: fontSizes.f10,
                        color: primaryColor,
                        fontFamily: fontFamily.light,
                      },
                    ]}
                  >
                    Goal
                  </Text>
                </View>
              </View>
              <Spacer height={height * 0.015} />
              <CustomButton
                onPress={() => {
                  const status = eventTimeStatus(
                    fundRaiseDetail?.startDate,
                    fundRaiseDetail?.endDate
                  );

                  if (status === "Campaign hasn’t started yet") {
                    ShowAlertMessage(
                      "Campaign hasn’t started yet.",
                      popTypes.error
                    );
                    return;
                  }

                  if (status === "Campaign has ended") {
                    ShowAlertMessage("Campaign has ended.", popTypes.error);
                    return;
                  }

                  setCommonState({ ...commonState, donateModal: true });
                  // setCommonState({ ...commonState, donateModal: true, hasPledge: detail?.frequency?.includes('pledge') });
                }}
                buttonStyle={{ width: "100%", height: height * 0.04 }}
                title={"Donate"}
              />
            </View>
          </View>
        </ImageBackground>
        <Spacer height={height * 0.01} />

        <View
          style={{
            height: height * 0.15,
            width: height * 0.3,
            alignSelf: "center",
            borderRadius: height * 0.01,
          }}
        >
          {!playVideo ? (
            <>
              <FastImage
                style={{ height: "100%", width: "100%" }}
                source={getImageUrl(fundRaiseDetail?.thumbnail)}
                // source={appImages.dummyImage}
              />
              <TouchableOpacity
                onPress={() =>
                  setCommonState({ ...commonState, playVideo: true })
                }
                style={{
                  height: height * 0.03,
                  width: height * 0.03,
                  position: "absolute",
                  zIndex: 9999,
                  alignSelf: "center",
                  top: height * 0.06,
                }}
              >
                <FastImage
                  style={{ height: "100%", width: "100%" }}
                  source={appImages.play}
                />
              </TouchableOpacity>
            </>
          ) : (
            <Video
              resizeMode="cover"
              paused={!playVideo}
              controls
              source={getImageUrl(fundRaiseDetail?.video)}
              // source={appImages.dummyVideo}
              style={{ height: "100%", width: "100%" }}
              onEnd={() => setCommonState({ ...commonState, playVideo: false })}
            />
          )}
        </View>

        <Spacer height={height * 0.01} />

        <View style={{ marginHorizontal: height * 0.01 }}>
          <Text
            style={[
              styles.text,
              {
                color: primaryColor,
                fontFamily: fontFamily.bold,
                fontSize: fontSizes.f15,
              },
            ]}
          >
            Our Mission
          </Text>
        </View>
        <View style={{ marginHorizontal: height * 0.01 }}>
          {/* <Text style={[styles.text, { color: primaryColor }]}>
            {fundRaiseDetail?.story}
          </Text> */}
          <RenderHTML
            contentWidth={width}
            source={{ html: fundRaiseDetail?.story }}
            tagsStyles={{
              p: { ...styles.storyText, color: primaryColor },
              li: { ...styles.storyText, color: primaryColor },
              ol: { ...styles.storyText, color: primaryColor },
            }}
            renderersProps={{
              ol: {
                markerTextStyle: {
                  ...styles.storyText,
                  color: primaryColor,
                  top: 8,
                },
              },
              ul: {
                markerTextStyle: {
                  ...styles.storyText,
                  color: primaryColor,
                  top: 8,
                },
              },
            }}
          />
        </View>
      </ScrollView>
      <CustomModal
        hasPledge={hasPledge}
        isVisible={donateModal}
        onClose={() => {
          if (Keyboard.isVisible()) {
            Keyboard.dismiss();
          } else {
            setCommonState({ ...commonState, donateModal: false, email: "" });
          }
        }}
        // message={"What would you like to do?"}
        leftButtonTitle={"Donate"}
        rightButtonTitle={"Pledge"}
        email={email}
        setEmail={(val) => {
          setCommonState({
            ...commonState,
            email: val,
          });
        }}
        onLeftPress={() => {
          handleDonate(false);
        }}
        onRightPress={() => {
          handleDonate(true);
        }}
      />
      <FundRaiseModal
        isFromFundrasing={false}
        isVisible={paymentModal}
        message={"DONATE"}
        paymentData={fundRaiseDetail}
        email={email}
        setIsVisible={(val) => {
          setCommonState({ ...commonState, paymentModal: val, email: "" });
        }}
      />
      <CreatePledgeModal
        isVisible={pledgeModal}
        message={"CREATE PLEDGE"}
        paymentData={fundRaiseDetail}
        email={email}
        setIsVisible={(val) => {
          setCommonState({ ...commonState, pledgeModal: val, email: "" });
        }}
      />

      <DonatePledgeModal
        isVisible={donatePledgeModal}
        message={"SUBMIT PLEDGE"}
        paymentData={pledgeData}
        setIsVisible={(val) => {
          setCommonState({ ...commonState, donatePledgeModal: val, email: "" });
        }}
        paymentMethodDetail={fundRaiseDetail?.paymentMethods}
      />
    </View>
  );
};

export default FundRaiseDetail;
