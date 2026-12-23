import {
  ActivityIndicator,
  Alert,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
// import { fetchPaymentIntent, capturePaymentIntent } from "./apiClient";
import {
  capturePaymentIntent,
  fetchPaymentIntent,
} from "../../helpers/stripeFunctions";

import { useStripeTerminal } from "@stripe/stripe-terminal-react-native";

function StripeTerminalComponent() {
  const [connected, setConnected] = useState(false);
  const [seraching, setSearching] = useState(false);
  const {
    discoverReaders,
    getConnectedReader,
    disconnectReader,
    retrievePaymentIntent,
    connectBluetoothReader,
    collectPaymentMethod,
    confirmPaymentIntent,
    initialize,
    isInitialized,
    setSimulatedCard,
    getPaymentStatus,
    discoveryMethod,
  } = useStripeTerminal({
    onUpdateDiscoveredReaders: async (readers) => {
      const selectedReader = readers[0];
      console.log("Reader Discovery", readers);
      const { reader, error } = await connectBluetoothReader({
        reader: selectedReader,
        locationId: "tml_F4qsEAcmZj66IL",
        autoReconnectOnUnexpectedDisconnect: true,
      });

      if (selectedReader.simulated) {
        setConnected(true);
        setSearching(false);
        Alert.alert("Connected", "Connected To Simulator.");
      }

      if (error) {
        console.log("Error in Discovery", error);
        Alert.alert("No reader Found", "Please Provide a reader");
        setSearching(false);
      } else {
        Alert.alert("Reader connected successfully", "");
        setConnected(true);
        setSearching(false);
      }
      const status = await getPaymentStatus();
    },
    onDidRequestReaderInput: async (input) => {
      console.log("Reader input detected:", input);
      if (
        input === "insertCard" ||
        input === "swipeCard" ||
        input === "tapCard"
      ) {
        console.log(
          "Card input received. Proceeding with payment collection..."
        );
        await collectPayment();
      }
    },
    onDidReportReaderEvent: async (input) => {
      console.log("ReaderEvent====", input);
    },
  });
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  useEffect(() => {
    initialize();
    async function init() {
      try {
        const granted = await PermissionsAndroid.request(
          "android.permission.ACCESS_FINE_LOCATION",
          {
            title: "Location Permission",
            message: "Stripe Terminal needs access to your location",
            buttonPositive: "Accept",
          }
        );
        const bluetoothGranted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        ]);
        if (
          bluetoothGranted["android.permission.BLUETOOTH_CONNECT"] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          bluetoothGranted["android.permission.BLUETOOTH_SCAN"] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log("Bluetooth permission granted");
        } else {
          Alert.alert(
            "Bluetooth permission is required to connect to a reader."
          );
        }
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("You can use the Location");
          setPermissionsGranted(true);
        } else {
          Alert.alert(
            "Location services are required in order to connect to a reader."
          );
        }
      } catch {
        Alert.alert(
          "Location services are required in order to connect to a reader."
        );
      }
    }

    if (Platform.OS === "android") {
      init();
    } else {
      setPermissionsGranted(true);
    }
  }, []);

  useEffect(() => {
    if (isInitialized) {
      setSearching(true);
      handleDiscoverReaders();
    }
  }, [isInitialized]);

  const handleDiscoverReaders = async () => {
    try {
      // List of discovered readers will be available within useStripeTerminal hook
      const reader = await getConnectedReader();
      console.log("this is a list of readers", reader);
      if (reader) {
        disconnectReader();
      }
      const { error } = await discoverReaders({
        discoveryMethod: "bluetoothScan",
        simulated: false,
      });

      if (error) {
        Alert.alert("Discover readers error: ", error?.message);
        setSearching(false);

        console.log("hellog", error?.message);
      } else {
        console.log("discoverReaders succeeded");
        setSearching(false);
      }
    } catch (err) {
      Alert.alert("Error discovering readers", "Error ");
      console.error("Error discovering readers:", err);
      setSearching(false);
    }
  };

  const processPayment = async (paymentIntent) => {
    const { paymentIntent: processPaymentPaymentIntent, error } =
      await confirmPaymentIntent({ paymentIntent });
    if (error) {
      console.log(`confirmPaymentIntent failed: ${error.message}`);
    } else if (processPaymentPaymentIntent) {
      console.log("confirmPaymentIntent succeeded");
    }
    const result = await capturePaymentIntent(processPaymentPaymentIntent?.id);
    if (!result) {
      console.log("capture failed");
    } else {
      console.log("capture succeeded");
      Alert.alert("Payment Successful!");
    }
  };

  const collectPayment = async () => {
    try {
      console.log("Starting payment collection");

      const clientSecret = await fetchPaymentIntent();
      console.log("Fetched client secret:", clientSecret);

      if (!clientSecret) {
        console.log("createPaymentIntent failed");
        return;
      }

      const { paymentIntent, error } = await retrievePaymentIntent(
        clientSecret
      );
      console.log("Retrieved Payment Intent:", paymentIntent);

      if (error) {
        console.log("Error retrieving payment intent:", error.message);
        return;
      }

      if (!paymentIntent) {
        console.log("Payment intent not found");
        return;
      }

      console.log("Calling collectPaymentMethod...");
      const { paymentIntent: collectedPaymentIntent, error: collectError } =
        await collectPaymentMethod({
          paymentIntent,
        });

      console.log("collectPaymentMethod response:", {
        collectedPaymentIntent,
        collectError,
      });

      if (collectError) {
        console.log("Error during collectPaymentMethod:", collectError.message);
      } else if (collectedPaymentIntent) {
        console.log("Payment collected successfully:", collectedPaymentIntent);
        // Proceed to confirm payment or capture payment intent here
        processPayment(collectedPaymentIntent);
      } else {
        console.log(
          "No collectedPaymentIntent returned from collectPaymentMethod"
        );
      }
    } catch (error) {
      console.error("Error during collect payment:", error);
    }
  };

  console.log(permissionsGranted, connected, "this is connectes");

  //   return (
  //     <>
  //       {permissionsGranted && connected ? (
  //         <View style={styles.container}>
  //           {seraching ? (
  //             <View
  //               style={{
  //                 justifyContent: "center",
  //                 alignItems: "center",
  //               }}
  //             >
  //               <Text>Searching for device ...</Text>
  //             </View>
  //           ) : (
  //             <>
  //               <Text style={{ fontSize: 40 }}>Stripe M2 Integration</Text>
  //               <Text style={{ fontSize: 40 }}>pay :1000 cents</Text>
  //               <TouchableOpacity
  //                 style={{
  //                   backgroundColor: "#3388ff",
  //                   width: "30%",
  //                   height: "5%",
  //                   borderRadius: 10,
  //                   justifyContent: "center",
  //                 }}
  //                 disabled={!permissionsGranted}
  //                 onPress={collectPayment}
  //               >
  //                 <Text style={{ color: "white", textAlign: "center" }}>
  //                   Collect payment
  //                 </Text>
  //               </TouchableOpacity>
  //             </>
  //           )}
  //         </View>
  //       ) : (
  //         <ActivityIndicator style={StyleSheet.absoluteFillObject} />
  //       )}
  //     </>
  //   );
}

export default StripeTerminalComponent;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // Center vertically
    alignItems: "center", // Center horizontally
    gap: 50,
  },
});
