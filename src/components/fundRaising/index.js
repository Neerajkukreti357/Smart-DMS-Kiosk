import * as Progress from "react-native-progress";

import {
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { ShowAlertMessage, popTypes } from "../../helpers/showAlertMessage";
import { eventTimeStatus, timeAfter } from "../../helpers/commonFunctions";
import { height, width } from "../../themes/spacing";
import {
  useCampaignListMutation,
  useUserCampaignDetailMutation,
} from "../../redux/services/auth";
import { useDispatch, useSelector } from "react-redux";

import CreatePledgeModal from "../createPledgeModal";
import CustomButton from "../customButton";
import CustomModal from "../customModal";
import DonatePledgeModal from "../donatePledgeModal";
import FundRaiseModal from "../fundRaiseModal";
import Spacer from "../spacer";
import { colors } from "../../themes/colors";
import { fontFamily } from "../../assets/fontFamily";
import fontSizes from "../../themes/fontSizes";
import { managerApiCall } from "../../helpers/manageApiCallFun";
import { navigate } from "../../navigations/navigationServices";
import { routesConstants } from "../../navigations/routeConstants";
import { setFundRaisingList } from "../../redux/slices/persistedSlice";
import { setHasFundRaisings } from "../../redux/slices/globalSlice";
import { useFocusEffect } from "@react-navigation/native";

const FundRaising = ({
  data,
  mainStyle,
  timeRemaining = true,
  buildingFontSize,
  renderStyle,
}) => {
  const dispatch = useDispatch();
  const [campaignList] = useCampaignListMutation();
  const [userCampaignDetail] = useUserCampaignDetailMutation();
  const [totalCount, setTotalCount] = useState(0);
  const { primaryColor, fundRaisingList } = useSelector(
    (state) => state.persist
  );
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

  const callFundRaiserApi = (offset = 0, limit = 10) => {
    const data = {
      limit,
      offset,
    };
    managerApiCall(
      campaignList,
      data,
      (res) => {
        const list = res?.data?.list || [];
        const total = res?.data?.paginationData?.totalCount || 0;
        setTotalCount(total);
        if (offset == 0) {
          if (list?.length == 0) {
            dispatch(setHasFundRaisings(false));
          }
          dispatch(setFundRaisingList(list));
        } else {
          dispatch(setFundRaisingList([...fundRaisingList, ...list]));
        }
      },
      () => {}
    );
  };

  const handleDonate = (isPledge) => {
    managerApiCall(
      userCampaignDetail,
      { campaignId: fundRaiseDetail?._id, email: email },
      (res) => {
        console.log("res========", res);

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
              fundRaiseDetail: {
                ...fundRaiseDetail,
                destinationAccount: res?.data?.destinationAccount,
              },
            });
          }
        }
      },
      () => {}
    );
  };

  useFocusEffect(
    React.useCallback(() => {
      callFundRaiserApi(0, 10);

      return () => {
        setTotalCount(0);
      };
    }, [])
  );

  const handleFetchMore = () => {
    if (fundRaisingList?.length >= totalCount) return;
    callFundRaiserApi(fundRaisingList?.length, 10);
    return;
  };
  return (
    <View
      style={{
        flex: 1,
        ...mainStyle,
      }}
    >
      <Text
        style={{
          ...styles.text,
          color: colors.secondaryColor,
        }}
      >
        FUNDRAISING
      </Text>

      {fundRaisingList?.length > 0 ? (
        <View
          style={{
            ...styles.container,
            flex: 1,
            justifyContent: "center",
          }}
        >
          <FlatList
            horizontal
            bounces={false}
            showsHorizontalScrollIndicator={false}
            data={fundRaisingList}
            onEndReached={handleFetchMore}
            onEndReachedThreshold={0.8}
            ListEmptyComponent={() => {
              return (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      ...styles.text,
                      color: primaryColor,
                    }}
                  >
                    No Fund Raising Available
                  </Text>
                </View>
              );
            }}
            ItemSeparatorComponent={() => <Spacer width={width * 0.01} />}
            renderItem={({ item }) => {
              return (
                <Pressable
                  // onPress={() => {
                  //   navigate(routesConstants.fundRaiseDetail, { detail: item });
                  // }}
                  style={{ ...styles.render, ...renderStyle }}
                >
                  <Text
                    style={{
                      ...styles.text,
                      fontSize: fontSizes.f6,
                      fontFamily: fontFamily.medium,
                      color: primaryColor,
                    }}
                  >
                    {item?.name}
                  </Text>
                  {/* <Text
                  style={{
                    ...styles.text,
                    fontSize: buildingFontSize || fontSizes.f5,
                    fontFamily: fontFamily.light,
                    color: colors.secondaryColor,
                  }}
                >
                  Building Better Communities
                </Text> */}
                  <Progress.Bar
                    color={colors.progressColor}
                    borderColor={primaryColor}
                    progress={
                      item?.receivedAmount?.toFixed(2) / item?.goalAmount
                    }
                    height={height * 0.01}
                    borderRadius={height * 0.05}
                    borderWidth={height * 0.002}
                    width={height * 0.16}
                  />
                  <Text
                    style={{
                      ...styles.text,
                      color: primaryColor,
                      fontFamily: fontFamily.medium,
                      fontSize: fontSizes.f9,
                    }}
                  >
                    $
                    {Number.isInteger(item?.receivedAmount)
                      ? item?.receivedAmount
                      : item?.receivedAmount.toFixed(2)}
                    /${item?.goalAmount}
                  </Text>
                  <Text
                    style={{
                      ...styles.text,
                      fontSize: fontSizes.f6,
                      fontFamily: fontFamily.medium,
                      color: primaryColor,
                    }}
                  >
                    {/* {timeAfter(item?.endDate)} */}
                    {eventTimeStatus(item?.startDate, item?.endDate)}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <CustomButton
                      buttonStyle={styles.buttonViewDetails}
                      title={"Donate"}
                      titleStyle={{ fontSize: fontSizes.f5 }}
                      onPress={() => {
                        const status = eventTimeStatus(
                          item?.startDate,
                          item?.endDate
                        );

                        if (status === "Campaign hasn’t started yet") {
                          ShowAlertMessage(
                            "Campaign hasn’t started yet.",
                            popTypes.error
                          );
                          return;
                        }

                        if (status === "Campaign has ended") {
                          ShowAlertMessage(
                            "Campaign has ended.",
                            popTypes.error
                          );
                          return;
                        }

                        setCommonState({
                          ...commonState,
                          donateModal: true,
                          fundRaiseDetail: item,
                          hasPledge: item?.isKioskPledge,
                        });
                      }}
                    />

                    <CustomButton
                      buttonStyle={styles.buttonViewDetails}
                      title={"View Details"}
                      titleStyle={{ fontSize: fontSizes.f5 }}
                      onPress={() => {
                        navigate(routesConstants.fundRaiseDetail, {
                          detail: item,
                        });
                      }}
                    />
                  </View>
                </Pressable>
              );
            }}
          />
          {/* {timeRemaining && (
          <View style={{}}>
            <View style={{ ...styles.render, ...renderStyle }}>
              <Text
                style={{
                  ...styles.text,
                  fontSize: fontSizes.f6,
                  fontFamily: fontFamily.medium,
                  color: primaryColor,
                }}
              >
                CURRENT CAMPAIGN
              </Text>
              <Text
                style={{
                  ...styles.text,
                  fontSize: buildingFontSize || fontSizes.f5,
                  fontFamily: fontFamily.light,
                  color: colors.secondaryColor,
                }}
              >
                Building Better Communities
              </Text>
              <Progress.Bar
                color={colors.progressColor}
                borderColor={primaryColor}
                progress={0.3}
                height={height * 0.015}
                borderRadius={height * 0.05}
                borderWidth={height * 0.002}
                width={height * 0.16}
              />
              <Text
                style={{
                  ...styles.text,
                  color: primaryColor,
                  fontFamily: fontFamily.medium,
                  fontSize: fontSizes.f11,
                }}
              >
                $75,000/$1,00,000
              </Text>
            </View>
          </View>
        )} */}
          {/* {timeRemaining && (
          <View style={{}}>
            <View style={styles.render}>
              <Text
                style={{
                  ...styles.text,
                  fontSize: fontSizes.f6,
                  fontFamily: fontFamily.medium,
                  color: primaryColor,
                }}
              >
                TIME REMAINING
              </Text>

              <View style={styles.container}>
                <Text
                  style={{
                    ...styles.text,
                    color: primaryColor,
                    fontFamily: fontFamily.medium,
                    fontSize: fontSizes.f11,
                  }}
                >
                  15 Days
                </Text>
              </View>
            </View>
          </View>
        )} */}
        </View>
      ) : (
        <View style={styles.noData}>
          <Text style={styles.noDataTxt}>No Data Found.</Text>
        </View>
      )}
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
        isFromFundrasing={true}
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
        isFromFundrasing={true}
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

export default FundRaising;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: fontSizes.f10,
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },

  render: {
    backgroundColor: colors.bgColor,
    padding: height * 0.01,
    borderRadius: height * 0.01,
    gap: height * 0.005,
    // height: height * 0.1,
    justifyContent: "space-between",

    // width: 00
    // flexShrink: 1,
  },
  img2: {
    height: 50,
    width: 50,
    borderRadius: 50,
    borderWidth: 1.5,
  },
  button: {
    width: width * 0.1,
    height: height * 0.026,
  },
  buttonViewDetails: {
    height: height * 0.022,
    width: height * 0.07,
    borderRadius: height * 0.005,
    // paddingHorizontal: 10
  },
  noData: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  noDataTxt: {
    fontSize: fontSizes.f12,
    color: "black",
    fontFamily: fontFamily.semiBold,
  },
});
