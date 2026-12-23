import { ShowAlertMessage, popTypes } from "../helpers/showAlertMessage";
import {
  collectBankAccountForPayment,
  confirmPayment,
  useStripe,
} from "@stripe/stripe-react-native";
import {
  paymentModalVisible,
  receiptModalOnOff,
  setApiLoaderOff,
  setApiLoaderOn,
} from "../helpers/commonFunctions";
import {
  setIsCampaign,
  setPaymentDetail,
  setSlicePaymentMethod,
} from "../redux/slices/globalSlice";
import {
  useCreateCampaignIntentMutation,
  useCreatePaymentIntentMutation,
  usePaymentSuccessMutation,
} from "../redux/services/auth";
import { useDispatch, useSelector } from "react-redux";
import { Config as envConfig } from "react-native-config";

import { Alert } from "react-native";
import Decimal from "decimal.js";
import { managerApiCall } from "../helpers/manageApiCallFun";
import { reset } from "../navigations/navigationServices";
import { useStripeTerminal } from "@stripe/stripe-terminal-react-native";

// Modify this import based on your setup

const usePayment = () => {
  const { getConnectedReader, discoverReaders, disconnectReader } =
    useStripeTerminal();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [createPaymentIntent] = useCreatePaymentIntentMutation();
  const [getCampaignIntent] = useCreateCampaignIntentMutation();
  const [paymentSuccess] = usePaymentSuccessMutation();
  const dispatch = useDispatch();
  const { token, kiosk } = useSelector((state) => state?.persist);
  const machineLabel = envConfig.MACHINE_LABEL;

  const { type, paymentMethod, paymentDetail } = useSelector(
    (state) => state?.global,
  );

  // Fetch payment sheet parameters

  const fetchPaymentSheetParams = async (orgName, selected, isCampaign) => {
    try {
      const payload = isCampaign
        ? paymentDetail?.isPledge
          ? {
              email: paymentDetail?.email,
              amount: new Decimal(selected).toString(),
              isTerminal: false,
              paymentMethod: [paymentMethod],
              name: paymentDetail?.name,
              phone: paymentDetail?.phone,
              countryCode: paymentDetail?.countryCode,
              campaignId: paymentDetail?.campaignId,
              frequency: "pledge",
              isSubmit: true,
              ids: paymentDetail?.ids,
              isAll: paymentDetail?.isAll,
              pledgeId: paymentDetail?.pledgeId,
              mailOption: paymentDetail?.mailOption,
              smsOption: paymentDetail?.smsOption,
              // destinationAccount: destinationAccount,
              source: machineLabel,
              // source: "KIOSK",
            }
          : {
              email: paymentDetail?.email,
              // name: orgName,
              amount: new Decimal(selected).toString(),
              isTerminal: false,
              paymentMethod: [paymentMethod],
              name: paymentDetail?.name,
              phone: paymentDetail?.phone,
              countryCode: paymentDetail?.countryCode,
              campaignId: paymentDetail?.campaignId,
              frequency: "donate",
              // destinationAccount: destinationAccount,
              mailOption: paymentDetail?.mailOption,
              smsOption: paymentDetail?.smsOption,
              source: machineLabel,
              // source: "KIOSK",
            }
        : {
            email: paymentDetail?.email,
            // name: orgName,
            amount: new Decimal(selected).toString(),
            isTerminal: false,
            paymentMethod: [paymentMethod ? paymentMethod : "card"],
            name: paymentDetail?.name,
            phone: paymentDetail?.phone,
            countryCode: paymentDetail?.countryCode,
            slotId: paymentDetail?.slotId,
            categoryId: paymentDetail?.categoryId,
            // destinationAccount: destinationAccount,
            mailOption: paymentDetail?.mailOption,
            smsOption: paymentDetail?.smsOption,
            //Newly added
            customFields: paymentDetail?.customFields,
            endDate: paymentDetail?.endDate,
            frequency: paymentDetail?.frequency,
            isLifeTime: paymentDetail?.isLifeTime,
            startDate: paymentDetail?.startDate,
            type: paymentDetail?.type,
            value: paymentDetail?.value || "",
            // amount: paymentDetail?.amount,
            oneTimeAmount: paymentDetail?.oneTimeAmount,
            monthlyAmount: paymentDetail?.monthlyAmount,
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            machineLabel: paymentDetail?.machineLabel,
            source: machineLabel,
            // source: "KIOSK",
          };
      console.log("payload----", payload);
      return new Promise((resolve, reject) => {
        const apiType = isCampaign ? getCampaignIntent : createPaymentIntent;
        managerApiCall(
          apiType,
          payload,
          (response) => {
            const {
              paymentIntentId,
              ephemeralKey,
              customerId,
              payment_intent,
              destinationAccount,
            } = response?.data;
            paymentModalVisible(false);
            console.log("DDDDD____: ", response);
            dispatch(
              setPaymentDetail({
                ...paymentDetail,
                destinationAccount: destinationAccount,
              }),
            );
            resolve({
              paymentIntentId,
              ephemeralKey,
              customerId,
              payment_intent,
            });
          },
          (error) => {
            console.error("Error during managerApiCall", error);
            reject(error);
          },
        );
      });
    } catch (error) {
      console.error("Error fetching payment sheet params", error);
      throw error;
    }
  };

  // Initialize payment sheet
  const initializePaymentSheet = async (orgName, selected, isCampaign) => {
    try {
      const { paymentIntentId, ephemeralKey, customerId, payment_intent } =
        await fetchPaymentSheetParams(orgName, selected, isCampaign);

      if (paymentMethod === "us_bank_account") {
        handleAch(paymentIntentId, payment_intent);
      } else {
        const { error } = await initPaymentSheet({
          paymentIntentClientSecret: paymentIntentId,
          customerEphemeralKeySecret: ephemeralKey,
          customerId: customerId,
          merchantDisplayName: "karobari.us",
        });

        if (error) {
          console.log("============", error);
          paymentModalVisible(false);
        } else {
          openPaymentSheet(payment_intent);
        }
      }
    } catch (error) {
      console.log("Error initializing payment sheet", error);
    }
  };

  // Open payment sheet
  const openPaymentSheet = async (payment_intent, destinationAccount) => {
    const { error } = await presentPaymentSheet();

    if (error) {
      // handleDiscoverReaders();
      console.log(`Erroropeningsheet: ${error.message}`);
      paymentModalVisible(false);
    } else {
      ShowAlertMessage("Your payment was successful!", popTypes.info);
      if (type) {
        reset(kiosk?.kioskScreen?.theme, 0);
      }
      dispatch(setSlicePaymentMethod(null));
      dispatch(setPaymentDetail(null));
      dispatch(setIsCampaign(false));
      receiptModalOnOff(true);
      // const payload = {
      //   payment_intent: payment_intent,
      //   destinationAccount: destinationAccount,
      // };
      // managerApiCall(
      //   paymentSuccess,
      //   payload,
      //   () => {
      //     // handleDiscoverReaders();
      //     ShowAlertMessage("Your payment was successful!", popTypes.info);
      //     if (type) {
      //       reset(kiosk?.kioskScreen?.theme, 0);
      //     }
      //     dispatch(setSlicePaymentMethod(null));
      //     dispatch(setPaymentDetail(null));
      //     dispatch(setIsCampaign(false));
      //   },
      //   () => {}
      // );
    }
  };

  const handleAch = async (clientSecret, payment_intent) => {
    setApiLoaderOn(true);
    const { paymentIntent, error } = await collectBankAccountForPayment(
      clientSecret,
      {
        paymentMethodType: "USBankAccount",
        paymentMethodData: {
          billingDetails: {
            name: paymentDetail?.name || "John Doe",
          },
        },
      },
    );

    if (error) {
      setApiLoaderOff(true);
      Alert.alert(`Error code: ${error.code}`, error.message);
    } else if (paymentIntent) {
      setApiLoaderOff(true);

      console.log("Payment status:", paymentIntent.status);

      if (paymentIntent.status === "RequiresConfirmation") {
        await confirmAchPayment(clientSecret, payment_intent);
      } else if (paymentIntent.status === "RequiresAction") {
        setApiLoaderOff(true);

        Alert.alert(
          "Pending Verification",
          "ACH payment requires microdeposit verification.",
        );
      }
    }
  };

  const confirmAchPayment = async (clientSecret, payment_intent) => {
    const { error, paymentIntent } = await confirmPayment(clientSecret, {
      paymentMethodType: "USBankAccount",
    });

    if (error) {
      setApiLoaderOff(true);

      Alert.alert(`Error code: ${error.code}`, error.message);
      console.log("error", error);
    } else if (paymentIntent) {
      if (paymentIntent.status === "Processing") {
        ShowAlertMessage("Your payment was successful!", popTypes.info);

        if (type) {
          reset(kiosk?.kioskScreen?.theme, 0);
        }
        dispatch(setSlicePaymentMethod(null));
        dispatch(setPaymentDetail(null));
        dispatch(setIsCampaign(false));
        receiptModalOnOff(true);

        // The debit has been successfully submitted and is now processing
        // const payload = {
        //   payment_intent: payment_intent,
        //   destinationAccount: destinationAccount,
        // };
        // managerApiCall(
        //   paymentSuccess,
        //   payload,
        //   () => {
        //     // handleDiscoverReaders();
        //     ShowAlertMessage("Your payment was successful!", popTypes.info);
        //     if (type) {
        //       reset(kiosk?.kioskScreen?.theme, 0);
        //     }
        //     dispatch(setSlicePaymentMethod(null));
        //     dispatch(setPaymentDetail(null));
        //     dispatch(setIsCampaign(false));
        //   },
        //   () => {}
        // );
        // setApiLoaderOff(true);
      }
      // else if (
      //   paymentIntent.status === PaymentIntents.Status.RequiresAction &&
      //   paymentIntent?.nextAction?.type === 'verifyWithMicrodeposits'
      // ) {
      //   // The payment must be verified with `verifyMicrodepositsForPayment`
      // } else {
      //   Alert.alert('Payment status:', paymentIntent.status);
      // }
    }
  };

  return {
    initializePaymentSheet,
  };
};

export default usePayment;
