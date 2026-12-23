import {
  Alert,
  Linking,
  Platform,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { ShowAlertMessage, popTypes } from "./src/helpers/showAlertMessage";
import {
  capturePaymentIntent,
  fetchPaymentIntent,
} from "./src/helpers/stripeFunctions";
import {
  isIOS,
  paymentModalVisible,
  receiptModalOnOff,
  setApiLoaderOff,
  setApiLoaderOn,
  setLoaderOff,
} from "./src/helpers/commonFunctions";
import {
  setDisableOuterPress,
  setHasQuickDonations,
  setIsCampaign,
  setIsCard,
  setLastDestinationAccount,
  setMainLoad,
  setPaymentDetail,
  setSlicePaymentMethod,
  setType,
} from "./src/redux/slices/globalSlice";
import {
  setKioskInfo,
  setKioskKey,
  setTheme,
} from "./src/redux/slices/persistedSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  useGetKioskInfoMutation,
  usePaymentSuccessMutation,
} from "./src/redux/services/auth";

import ApiLoader from "./src/components/apiLoader";
import CommonModal from "./src/components/commanModal";
import Decimal from "decimal.js";
import FlashMessage from "react-native-flash-message";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import Loader from "./src/components/loader";
import { MainStack } from "./src/navigations/stack";
import ReceiptModal from "./src/components/receiptModal/receiptModal";
import { StripeProvider } from "@stripe/stripe-react-native";
import { colors } from "./src/themes/colors";
import { Config as envConfig } from "react-native-config";
import { fontFamily } from "./src/assets/fontFamily";
import fontSizes from "./src/themes/fontSizes";
import { height } from "./src/themes/spacing";
import { managerApiCall } from "./src/helpers/manageApiCallFun";
import usePayment from "./src/hooks/usePayment";
import { useStripeTerminal } from "@stripe/stripe-terminal-react-native";
import uuid from "react-native-uuid";
import { reset } from "./src/navigations/navigationServices";
import { request, PERMISSIONS, RESULTS } from "react-native-permissions";
async function init(setPermissionsGranted, setPermissionModal) {
  try {
    setPermissionModal(""); // reset first

    if (Platform.OS === "android") {
      // Android-specific (your original logic)
      const locationGranted = await request(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        {
          title: "Location Permission",
          message: "Stripe Terminal needs access to your location",
          buttonPositive: "Accept",
        },
      );

      const bluetoothConnect = await request(
        PERMISSIONS.ANDROID.BLUETOOTH_CONNECT,
      );
      const bluetoothScan = await request(PERMISSIONS.ANDROID.BLUETOOTH_SCAN);

      const isBluetoothGranted =
        bluetoothConnect === RESULTS.GRANTED &&
        bluetoothScan === RESULTS.GRANTED;

      if (!isBluetoothGranted) {
        setPermissionModal("bluePermission");
        setLoaderOff(true);
        return;
      }

      if (locationGranted !== RESULTS.GRANTED) {
        setPermissionModal("locPermission");
        setLoaderOff(true);
        return;
      }
    } else if (Platform.OS === "ios") {
      // iOS: Request location (when in use) and Bluetooth is auto-prompted on use
      const locationStatus = await request(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );

      if (locationStatus !== RESULTS.GRANTED) {
        setPermissionModal("locPermission"); // or custom modal for iOS
        setLoaderOff(true);
        return;
      }

      // Bluetooth permission on iOS is prompted automatically when CoreBluetooth is accessed (by Stripe SDK init/discover)
      // No explicit request needed, but ensure Info.plist has the description
    }

    // ✅ All required permissions granted (or handled)
    setPermissionModal("");
    setPermissionsGranted(true);
    setLoaderOff(true);
  } catch (e) {
    console.log("Permission error:", e);
    setLoaderOff(true);
  }
}

const orgName = envConfig.ORG_NAME;
//const orgName = "lastTestAdmin";
// const orgName = "vric";
const machineLabel = envConfig.MACHINE_LABEL;
// const machineLabel = "Machine1";
const stripeKey = {
  ["live"]: envConfig.STRIPE_LIVE_KEY,
  ["test"]: envConfig.STRIPE_TEST_KEY,
  ["location_live"]: envConfig.LOCATION_LIVE_KEY,
  ["location_test"]: envConfig.LOCATION_TEST_KEY,
  ["orgName"]: envConfig.ORG_NAME,
  // ["orgName"]: "lastTestAdmin",
  // ["orgName"]: "vric",
};

const App = () => {
  const dispatch = useDispatch();
  const {
    paymentAmount,
    paymentDetail,
    paymentModal,
    isCard,
    type,
    mainLoad,
    isCampaign,
    receiptModalVisible,
    disableOuterPress,
  } = useSelector((state) => state?.global);

  const { kioskKey, kiosk } = useSelector((state) => state?.persist);

  const [paymentSuccess] = usePaymentSuccessMutation();

  const [permissionModal, setPermissionModal] = useState("");
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  let readerTimeout;

  const { initializePaymentSheet } = usePayment();

  const {
    discoverReaders,
    getConnectedReader,
    disconnectReader,
    retrievePaymentIntent,
    // connectBluetoothReader,
    collectPaymentMethod,
    confirmPaymentIntent,
    initialize,
    isInitialized,
    getOfflineStatus,
    createPaymentIntent,
    getPaymentStatus,
    cancelDiscovering,
    // connectLocalMobileReader,
    connectReader,
    supportsReadersOfType,
  } = useStripeTerminal({
    // onUpdateDiscoveredReaders: async (readers) => {
    //   setApiLoaderOn();
    //   const selectedReader = readers[0];
    //   Alert.alert("Reader Found", selectedReader?.serialNumber);
    //   let reader = null;
    //   let error = null;
    //   let connectionType = null;

    //   try {
    //     if (kiosk?.kioskUseNFC) {
    //       // Connect using Tap to Pay (localMobile)
    //       const result = await connectLocalMobileReader({
    //         reader: selectedReader,
    //         // locationId: "tml_GSJwUQCRwSwJPg",
    //         locationId: paymentDetail?.location || kiosk?.location,
    //         autoReconnectOnUnexpectedDisconnect: true,
    //         // locationId: kioskKey
    //         //   ? stripeKey["location_live"]
    //         //   : stripeKey["location_test"],
    //         // autoReconnectOnUnexpectedDisconnect is currently only supported for Bluetooth readers
    //         // For localMobile it is ignored or has no effect (check latest docs)
    //       });

    //       reader = result.reader;
    //       error = result.error;
    //       connectionType = "Tap to Pay (NFC)";
    //     } else {
    //       // Connect using Bluetooth reader (e.g. M2)
    //       const result = await connectBluetoothReader({
    //         reader: selectedReader,
    //         // locationId: "tml_GSJwUQCRwSwJPg",
    //         locationId: paymentDetail?.location || kiosk?.location,
    //         // locationId: kioskKey
    //         //   ? stripeKey["location_live"]
    //         //   : stripeKey["location_test"],
    //         autoReconnectOnUnexpectedDisconnect: true, // works for Bluetooth
    //       });

    //       reader = result.reader;
    //       error = result.error;
    //       connectionType = "Bluetooth Reader";
    //     }

    //     console.log("selectedReader", selectedReader);
    //     if (selectedReader.simulated) {
    //       Alert.alert("Connected", "Connected To Simulator.");
    //       setApiLoaderOff();
    //     }

    //     if (error) {
    //       Alert.alert("Connected", "no Reader Found.", error);
    //       setApiLoaderOff();
    //       console.log("Error in Discovery", error);
    //     } else {
    //       Alert.alert("Reader connected successfully");
    //       setApiLoaderOff();
    //     }
    //   } catch (err) {
    //     Alert.alert(`"Error", ${err}`);
    //   } finally {
    //     setApiLoaderOff();
    //   }
    // },

    onUpdateDiscoveredReaders: async (readers) => {
      if (!readers?.length) return;

      setApiLoaderOn();

      try {
        const selectedReader = readers[0];

        // Alert.alert("Reader Found", selectedReader?.serialNumber);

        let result;

        if (kiosk?.kioskScreen?.kioskUseNFC) {
          result = await connectReader(
            {
              reader: selectedReader,
              locationId: paymentDetail?.location || kiosk?.location,
              autoReconnectOnUnexpectedDisconnect: true,
            },
            "tapToPay",
          );
        } else {
          result = await connectReader(
            {
              reader: selectedReader,
              locationId: paymentDetail?.location || kiosk?.location,
              autoReconnectOnUnexpectedDisconnect: true,
            },
            "bluetoothScan",
          );
        }

        const { reader, error } = result;

        if (error) {
          console.log("Reader connection error:", error);
          Alert.alert(
            "Connection Failed",
            error.message || "Unable to connect",
          );
          return;
        }

        if (reader?.simulated) {
          // Alert.alert("Connected", "Connected to Simulator");
        } else {
          // Alert.alert("Connected", "Reader connected successfully");
        }
      } catch (err) {
        console.log("Unexpected error:", err);
        Alert.alert("Error", err?.message || "Something went wrong");
      } finally {
        setApiLoaderOff(); // ✅ ALWAYS runs
      }
    },
    onDidDisconnectReader: (reader) => {
      console.log("disconnect??????", reader);
    },
    onDidReportReaderEvent: async (input) => {
      console.log("ReaderEvent====", input);
      if (
        input === "cardInserted" ||
        input === "swipeCard" ||
        input === "tapCard"
      ) {
        // await collectPayment();
        // Alert.alert("Card input detected", `${input} input detected`);
        console.log(
          "Card input received. Proceeding with payment collection...",
        );
        ShowAlertMessage("Do not remove your card.", popTypes.error);
      }
    },

    //For offline captures
    onDidForwardPaymentIntent: async (paymentIntent, error) => {
      console.log("on forward offline case!!!", paymentIntent);
      if (error) {
        console.log(error);
      } else if (paymentIntent.status == "requires_capture") {
        const result = await capturePaymentIntent(paymentIntent?.id);
        if (!result) {
          console.log("capture failed");
          paymentModalVisible(false);
          ShowAlertMessage(
            "Payment not Successful, You can remove your card and Try Again!",
            popTypes.error,
          );
        } else {
          console.log("capture succeeded");
          ShowAlertMessage("Your payment was successful!", popTypes.info);
          paymentModalVisible(false);
          dispatch(setIsCard(false));
          ShowAlertMessage("Your payment was successful!", popTypes.info);
          if (type) {
            reset(kiosk?.kioskScreen?.theme, 0);
            dispatch(setType(null));
          }
          dispatch(setSlicePaymentMethod(null));
          dispatch(setPaymentDetail(null));
          dispatch(setIsCampaign(false));
          receiptModalOnOff(true);

          // const payload = {
          //   paymentMethod: "card",
          //   payment_intent: paymentIntent,
          //   email: paymentDetail?.email,
          //   name: paymentDetail?.name,
          //   phone: paymentDetail?.phone,
          //   countryCode: paymentDetail?.countryCode,
          //   slotId: paymentDetail?.slotId,
          //   categoryId: paymentDetail?.categoryId,
          //   destinationAccount: paymentDetail?.destinationAccount,
          // };
          // managerApiCall(
          //   paymentSuccess,
          //   payload,
          //   () => {
          //     paymentModalVisible(false);
          //     dispatch(setIsCard(false));
          //     ShowAlertMessage("Your payment was successful!", popTypes.info);
          //     if (type) {
          //       reset(kiosk?.kioskScreen?.theme, 0);
          //       dispatch(setType(null));
          //     }
          //     dispatch(setSlicePaymentMethod(null));
          //     dispatch(setPaymentDetail(null));
          //     dispatch(setIsCampaign(false));
          //   },
          //   () => {}
          // );
        }
      } else {
        // Handle the paymentIntent.status as appropriate.
      }
    },
  });

  // useEffect(() => {
  //   const checkDeviceCompatibility = async () => {
  //     if (!isInitialized) return; // Wait for SDK to initialize

  //     try {
  //       const res = await supportsReadersOfType({
  //         deviceType: "tapToPay",
  //         discoveryMethod: "tapToPay",
  //       });
  //       console.log("res :>> ", res);
  //       Alert.alert(`"supported :>> ", ${JSON.stringify(res)}`);
  //       // if (supported) {
  //       //   Alert.alert("✅ Device supports Tap to Pay on Android");
  //       //   // You can safely proceed with real localMobile discovery later
  //       // } else {
  //       //   console.log("❌ Tap to Pay not supported:", reason);

  //       //   // Show user-friendly message (once, not repeatedly)
  //       //   Alert.alert(
  //       //     "Tap to Pay Unavailable",
  //       //     "This device does not support contactless payments (Tap to Pay).\n\n" +
  //       //       `Reason: ${reason || "Incompatible hardware"}\n\n` +
  //       //       "Using simulated mode instead.",
  //       //     [{ text: "OK" }]
  //       //   );

  //       //   // Optionally force simulated mode
  //       // }
  //     } catch (error) {
  //       Alert.alert(`Error checking reader support: ${error}`);
  //       // Fallback to simulated on error
  //     }
  //   };

  //   if (isInitialized) {
  //     checkDeviceCompatibility();
  //   }
  // }, [isInitialized]);

  useEffect(() => {
    // if (Platform.OS === "android") {
    init(setPermissionsGranted, setPermissionModal);
    // } else {
    //   setPermissionsGranted(true);
    // }
  }, []);

  useEffect(() => {
    if (permissionsGranted && !isInitialized) {
      initialize();
    }
  }, [permissionsGranted]);

  useEffect(() => {
    if (isInitialized && kiosk?.kioskStripeIntegration) {
      handleDiscoverReaders();
    }
  }, [isInitialized, kiosk?.kioskStripeIntegration]);

  const handleDiscoverReaders = async () => {
    let timeOut;
    try {
      timeOut = setTimeout(() => {
        Alert.alert("No readers found.");
      }, 8000);

      const currentlyConnected = await getConnectedReader();
      if (currentlyConnected) {
        console.log("Disconnecting existing reader...");
        await disconnectReader();
      }

      const { error } = await discoverReaders({
        discoveryMethod: kiosk?.kioskScreen?.kioskUseNFC
          ? "tapToPay"
          : "bluetoothScan",
        // discoveryMethod: "localMobile",
        simulated: false,
        // simulated: true,
      });

      if (error) {
        console.log("Discover Readers Error: ", error);
        Alert.alert("Discover readers error: ", error.message);
        return;
      }

      console.log("discoverReaders started successfully");
      ShowAlertMessage("Discover readers started successfully", popTypes.info);
    } catch (err) {
      Alert.alert("Error discovering readers", "Error ");
      console.error("Error discovering readers:", err);
    } finally {
      if (timeOut) {
        clearTimeout(timeOut);
      }
    }
  };

  const processPayment = async (paymentIntent, payment_intent) => {
    const { paymentIntent: processPaymentPaymentIntent, error } =
      await confirmPaymentIntent({ paymentIntent });
    if (error) {
      paymentModalVisible(false);
      dispatch(setIsCard(false));
      dispatch(setPaymentDetail(null));
      // ShowAlertMessage("Payment not Successful",popTypes.error)

      console.log(`confirmPaymentIntent failed: ${error.message}`);
    } else if (processPaymentPaymentIntent) {
      console.log(
        "confirmPaymentIntent succeeded",
        processPaymentPaymentIntent,
      );
    }
    let result;

    try {
      if (processPaymentPaymentIntent?.status == "requiresCapture") {
        const offlineDetails = processPaymentPaymentIntent?.offlineDetails;
        if (offlineDetails?.requiresUpload === true) {
          ShowAlertMessage(
            "Payment was successful, please turn on internet for capture.",
            popTypes.info,
          );
        } else {
          result = await capturePaymentIntent(
            processPaymentPaymentIntent?.id,
            paymentDetail?.destinationAccount,
          );
          if (!result) {
            console.log("capture failed");
            paymentModalVisible(false);
            dispatch(setIsCard(false));
            dispatch(setPaymentDetail(null));

            ShowAlertMessage(
              "Payment not Successful, You can remove your card and Try Again!",
              popTypes.error,
            );
          } else {
            console.log("capture succeeded");
            ShowAlertMessage("Your payment was successful!", popTypes.info);

            paymentModalVisible(false);
            dispatch(setIsCard(false));
            ShowAlertMessage("Your payment was successful!", popTypes.info);
            if (type) {
              reset(kiosk?.kioskScreen?.theme, 0);
              dispatch(setType(null));
            }
            dispatch(setSlicePaymentMethod(null));
            dispatch(setPaymentDetail(null));
            dispatch(setIsCampaign(false));
            const payload = {
              paymentMethod: "card",
              payment_intent: payment_intent,
              email: paymentDetail?.email,
              name: paymentDetail?.name,
              phone: paymentDetail?.phone,
              countryCode: paymentDetail?.countryCode,
              slotId: paymentDetail?.slotId,
              categoryId: paymentDetail?.categoryId,
            };
            // managerApiCall(
            //   paymentSuccess,
            //   payload,
            //   () => {
            //     paymentModalVisible(false);
            //     dispatch(setIsCard(false));
            //     ShowAlertMessage("Your payment was successful!", popTypes.info);
            //     if (type) {
            //       reset(routesConstants.theme1, 0);
            //       dispatch(setType(null));
            //     }
            //     dispatch(setSlicePaymentMethod(null));
            //     dispatch(setPaymentDetail(null));
            //     dispatch(setIsCampaign(false));
            //   },
            //   () => {}
            // );
          }
        }
      }
    } catch (error) {
      paymentModalVisible(false);
      dispatch(setIsCard(false));
      dispatch(setPaymentDetail(null));
      console.log("CaptureError=====", error);
    }
    // const result = await capturePaymentIntent(processPaymentPaymentIntent?.id);
  };

  const collectPayment = async () => {
    const offlineStatus = await getOfflineStatus();
    console.log("offlineStatus", offlineStatus);

    if (offlineStatus?.sdk?.networkStatus == "offline") {
      try {
        const paymentIntent = await createPaymentIntent({
          // amount: paymentAmount * 100,
          // offlineBehavior: 'force_offline',
          amount: new Decimal(paymentAmount).times(100).toNumber(),
          currency: "usd",
          paymentMethodTypes: ["card_present", "card"],
          captureMethod: "manual",
          metadata: {
            order_id: uuid.v4(),
          },
        });
        console.log("paymentIntent", paymentIntent);
        const collectIntent = await collectPaymentMethod({
          paymentIntent: paymentIntent?.paymentIntent,
          allowRedisplay: "always",
        });
        if (collectIntent?.error) {
          console.log(
            "Error during collectPaymentMethod:",
            collectIntent?.error,
          );
          paymentModalVisible(false);
          dispatch(setIsCard(false));
          dispatch(setPaymentDetail(null));
        } else if (collectIntent?.paymentIntent) {
          console.log("Payment collected successfully:", collectIntent);
          processPayment(
            collectIntent?.paymentIntent,
            // clientSecret?.payment_intent
            paymentIntent?.metadata?.order_id,
          );
        } else {
          console.log(
            "No collectedPaymentIntent returned from collectPaymentMethod",
          );
        }
      } catch (error) {
        console.log("error--", error);
        paymentModalVisible(false);
        dispatch(setIsCard(false));
        dispatch(setPaymentDetail(null));
      }
    } else {
      try {
        const clientSecret = await fetchPaymentIntent(
          paymentDetail?.email,
          paymentAmount,
        );

        if (!clientSecret?.paymentIntentId) {
          paymentModalVisible(false);
          dispatch(setIsCard(false));
          dispatch(setPaymentDetail(null));
          return;
        }
        const { paymentIntent, error } = await retrievePaymentIntent(
          clientSecret?.paymentIntentId,
        );
        if (error) {
          paymentModalVisible(false);
          dispatch(setIsCard(false));
          dispatch(setPaymentDetail(null));
          console.log("Error retrieving payment intent:", error.message, error);
          return;
        }
        if (!paymentIntent) {
          paymentModalVisible(false);
          dispatch(setIsCard(false));
          dispatch(setPaymentDetail(null));
          console.log("Payment intent not found");
          return;
        }
        const collectIntent = await collectPaymentMethod({
          paymentIntent,
          allowRedisplay: "always",
        });
        if (collectIntent?.error) {
          if (kiosk?.categoryQuickDonations?.length === 1) {
            paymentModalVisible(false);
            dispatch(setIsCard(false));
            dispatch(setPaymentDetail(null));
          }
          console.log(
            "Error during collectPaymentMethod:",
            collectIntent?.error,
          );
        } else if (collectIntent?.paymentIntent) {
          console.log("Payment collected successfully:", collectIntent);
          processPayment(
            collectIntent?.paymentIntent,
            clientSecret?.payment_intent,
          );
        } else {
          if (kiosk?.categoryQuickDonations?.length === 1) {
            paymentModalVisible(false);
            dispatch(setIsCard(false));
            dispatch(setPaymentDetail(null));
          }
          console.log(
            "No collectedPaymentIntent returned from collectPaymentMethod",
          );
        }
      } catch (error) {
        // ShowAlertMessage("Payment not Successful, You can remove your card and Try Again!",popTypes.error)
        console.error("Error during collect payment:", error);
        ShowAlertMessage("Error during collect payment", popTypes.error);
        paymentModalVisible(false);
        dispatch(setIsCard(false));
      }
    }
  };

  useEffect(() => {
    if (isCard) {
      collectPayment();
    }
  }, [isCard]);

  const [getKioskInfo] = useGetKioskInfoMutation();

  useEffect(() => {
    managerApiCall(
      getKioskInfo,
      {
        name: orgName,
        machineLabel: machineLabel,
      },
      (res) => {
        console.log("res====", JSON.stringify(res));
        if (res?.data?.kiosk?.categoryQuickDonations?.length === 1) {
          dispatch(setDisableOuterPress(true));
        }
        dispatch(setTheme(res?.data?.kiosk?.kioskTheme));
        dispatch(setKioskInfo(res?.data?.kiosk));
        dispatch(
          setLastDestinationAccount(res?.data?.kiosk?.destinationAccount),
        );
        dispatch(setKioskKey(res?.data?.isLive));
        dispatch(setMainLoad(true));
        res?.data?.kiosk?.kioskQuickDonations?.length == 0 &&
          dispatch(setHasQuickDonations(false));
      },
      (errrr) => {
        dispatch(setMainLoad(true));
      },
    );
  }, []);

  return (
    <StripeProvider
      // publishableKey={stripeKey["test"]}
      publishableKey={kioskKey ? stripeKey["live"] : stripeKey["test"]}
      stripeAccountId={paymentDetail?.destinationAccount}
    >
      <GestureHandlerRootView>
        <KeyboardProvider>
          <View style={{ flex: 1 }}>
            <StatusBar
              backgroundColor={colors.bgColor}
              barStyle={"dark-content"}
            />
            {mainLoad && <MainStack />}
            {/* <Loader /> */}
            <CommonModal
              visible={Boolean(permissionModal)}
              leftBtnTxt={"Close"}
              leftBtnFunc={() => {
                setLoaderOff(true);
                setPermissionModal("");
              }}
              rightBtnTxt={"Settings"}
              rightBtnFunc={() => Linking.openSettings()}
              onClose={() => setPermissionModal("")}
              header={
                permissionModal == "bluePermission"
                  ? "Bluetooth Permission Required"
                  : "Location Permission Reuqired"
              }
              mainTxt={
                permissionModal == "bluePermission"
                  ? "This app requires Bluetooth permissions to function properly. Please enable them in the settings."
                  : "Location services are required in order to connect to a reader."
              }
            />
            <Loader
              disableOuterPress={disableOuterPress}
              visible={paymentModal}
              onPress={() => {
                // disconnectReader();
                dispatch(setIsCard(false));
                initializePaymentSheet(
                  stripeKey["orgName"],
                  paymentAmount,
                  isCampaign,
                  paymentDetail?.destinationAccount,
                );
              }}
            />
            <ReceiptModal
              visible={receiptModalVisible}
              onPress={() => receiptModalOnOff(false)}
            />
            <ApiLoader />
          </View>
          <FlashMessage
            statusBarHeight={isIOS ? 45 : height * 0.01}
            position="top"
            style={{ zIndex: 99999999, elevation: 999999999 }}
            titleStyle={styles.titleStyle}
            textStyle={styles.textStyle}
          />
        </KeyboardProvider>
      </GestureHandlerRootView>
    </StripeProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  titleStyle: {
    fontSize: fontSizes.f17,
    fontFamily: fontFamily.medium,
    color: "#fff",
    textAlign: "left",
    // marginTop: 0,
    lineHeight: height * 0.04,
    includeFontPadding: false,
  },
  textStyle: {
    fontSize: fontSizes.f16,
    fontFamily: fontFamily.medium,
    color: "#fff",
    textAlign: "left",
  },
});
