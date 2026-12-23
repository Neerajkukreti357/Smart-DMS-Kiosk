// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Button,
//   ScrollView,
//   Alert,
//   Platform,
// } from "react-native";
// import NfcManager, { NfcTech, Ndef } from "react-native-nfc-manager";

// NfcManager.start();

// const Nfc = () => {
//   const [hasNfc, setHasNfc] = useState(null);
//   const [tagContent, setTagContent] = useState(null);
//   const [isWriting, setIsWriting] = useState(false);
//   const [emulating, setEmulating] = useState(false);
//   let richText = false;

//   async function readNdef() {
//     try {
//       // register for the NFC tag with NDEF in it
//       await NfcManager.requestTechnology(NfcTech.Ndef);
//       // the resolved tag object will contain `ndefMessage` property
//       const tag = await NfcManager.getTag();
//       console.warn("Tag found", tag);
//     } catch (ex) {
//       console.warn("Oops!", ex);
//     } finally {
//       // stop the nfc scanning
//       NfcManager.cancelTechnologyRequest();
//     }
//   }

//   // Check NFC support on component mount
//   useEffect(() => {
//     const checkNfc = async () => {
//       const supported = await NfcManager.isSupported();
//       console.log("supported: ", supported);
//       if (supported) {
//         await new Promise((resolve) => setTimeout(resolve, 5000));
//         await NfcManager.start();
//         const enabled = await NfcManager.isEnabled();
//         console.log("enabled: ", enabled);
//         setHasNfc(enabled);
//         if (!enabled) {
//           Alert.alert("NFC Disabled", "Please enable NFC in settings");
//         }
//       } else {
//         setHasNfc(false);
//       }
//     };

//     checkNfc();

//     return () => {
//       NfcManager.cancelTechnologyRequest();
//     };
//   }, []);

//   // const readTag = async () => {
//   //   try {
//   //     setTagContent('Reading...');
//   //     await NfcManager.requestTechnology(NfcTech.Ndef);
//   //     const tag = await NfcManager.getTag();
//   //     // const stg = await NfcManager.goToNfcSetting();
//   //     console.log('setting: ', stg);
//   //     setTagContent(JSON.stringify(tag, null, 2));
//   //   } catch (ex) {
//   //     setTagContent('Error: ' + ex.message);
//   //   } finally {
//   //     NfcManager.cancelTechnologyRequest();
//   //   }
//   // };

//   const readTag = async () => {
//     try {
//       setTagContent("Reading...");

//       // Request NFC technology
//       await NfcManager.requestTechnology([
//         NfcTech.IsoDep, // For payment cards
//         NfcTech.NfcA, // For NFC-A cards
//         NfcTech.NfcB, // For NFC-B cards
//       ]);

//       // Get tag information
//       const tag = await NfcManager.getTag();
//       console.log("Raw tag data:", tag);

//       // Extract the UID (already in hex format)
//       const cardUID = tag?.id || "No UID found";
//       console.log("cardIDDDD: ", cardUID);
//       setTagContent(
//         `Card Detected\n` +
//           `UID: ${cardUID}\n` +
//           `Tech Types: ${tag?.techTypes?.join(", ") || "Unknown"}\n` +
//           `Raw Data: ${JSON.stringify(tag, null, 2)}`
//       );
//     } catch (ex) {
//       setTagContent("Error: " + ex.message);
//       console.error("NFC read error:", ex);
//     } finally {
//       NfcManager.cancelTechnologyRequest();
//     }
//   };

//   // Write to NFC Tag
//   const writeTag = async () => {
//     setIsWriting(true);
//     try {
//       await NfcManager.requestTechnology(NfcTech.Ndef);

//       const bytes = Ndef.encodeMessage([
//         Ndef.textRecord("Hello from React Native!"),
//       ]);

//       if (bytes) {
//         await NfcManager.ndefHandler.writeNdefMessage(bytes);
//         Alert.alert("Success", "Message written to tag!");
//       }
//     } catch (ex) {
//       Alert.alert("Error", "Failed to write: " + ex.message);
//     } finally {
//       setIsWriting(false);
//       NfcManager.cancelTechnologyRequest();
//     }
//   };

//   // Emulate NFC Tag
//   const toggleEmulation = async () => {
//     if (emulating) {
//       await NfcManager.cancelTechnologyRequest();
//       setEmulating(false);
//     } else {
//       try {
//         await NfcManager.requestTechnology(NfcTech.Ndef);
//         setEmulating(true);

//         const bytes = Ndef.encodeMessage([
//           Ndef.textRecord("I am a React Native NFC emulator!"),
//         ]);

//         NfcManager.setNdefPushMessage(bytes);
//       } catch (ex) {
//         Alert.alert("Error", "Emulation failed: " + ex.message);
//         setEmulating(false);
//       }
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>NFC Demo</Text>

//       {hasNfc === false && (
//         <Text style={styles.error}>Your device doesn't support NFC</Text>
//       )}

//       <View style={styles.buttonContainer}>
//         <Button title="Read NFC Tag" onPress={readTag} disabled={!hasNfc} />

//         <Button
//           title={isWriting ? "Writing..." : "Write NFC Tag"}
//           onPress={writeTag}
//           disabled={!hasNfc || isWriting}
//         />

//         <Button
//           title={emulating ? "Stop Emulation" : "Emulate NFC Tag"}
//           onPress={toggleEmulation}
//           disabled={!hasNfc}
//           color={emulating ? "red" : "#007AFF"}
//         />
//       </View>

//       <ScrollView style={styles.tagContent}>
//         <Text style={styles.tagText}>
//           {tagContent || "No tag content yet. Tap a button above."}
//         </Text>
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: "#f5f5f5",
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 20,
//     textAlign: "center",
//   },
//   error: {
//     color: "red",
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   buttonContainer: {
//     gap: 10,
//     marginBottom: 20,
//   },
//   tagContent: {
//     backgroundColor: "white",
//     padding: 15,
//     borderRadius: 5,
//     borderWidth: 1,
//     borderColor: "#ddd",
//   },
//   tagText: {
//     fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
//   },
// });

// export default Nfc;

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  ScrollView,
  Alert,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import NfcManager, { NfcTech, Ndef } from "react-native-nfc-manager";
import { useStripe } from "@stripe/stripe-react-native";
import { topInset } from "../../helpers/commonFunctions";

NfcManager.start();

const Nfc = () => {
  const { createPaymentMethod } = useStripe();
  const [hasNfc, setHasNfc] = useState(null);
  const [tagContent, setTagContent] = useState(null);
  const [isReading, setIsReading] = useState(false);
  const [cardData, setCardData] = useState(null);
  const [paymentMethodId, setPaymentMethodId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState("");
  const testVirtualCards = {
    mastercard: {
      number: "5555555555554444",
      expiry: "12/25",
      cvc: "123",
      name: "Test User",
      type: "MasterCard",
    },
    visa: {
      number: "4242424242424242",
      expiry: "12/25",
      cvc: "123",
      name: "Test User",
      type: "Visa",
    },
    amex: {
      number: "378282246310005",
      expiry: "12/25",
      cvc: "1234",
      name: "Test User",
      type: "American Express",
    },
  };
  const [selectedCard, setSelectedCard] = useState(testVirtualCards.visa);
  const [simulateNfc, setSimulateNfc] = useState(false);

  const simulateNFCTap = () => {
    setSimulateNfc(true);
    // Simulate reading process
    setTagContent(
      `🔍 Simulating NFC card tap...\n\n` +
        `Card Type: ${selectedCard.type}\n` +
        `Card Number: **** **** **** ${selectedCard.number.slice(-4)}\n` +
        `Expiry: ${selectedCard.expiry}\n` +
        `Cardholder: ${selectedCard.name}\n\n` +
        `✅ Card read successfully!`
    );

    // Simulate Stripe payment method creation
    setTimeout(() => {
      const paymentMethodId = `pm_test_${Math.random()
        .toString(36)
        .substr(2, 10)}`;
      setTagContent(
        (prev) =>
          prev +
          `\n\n💳 Payment Method Created:\n${paymentMethodId}\n\n✅ Ready for payment!`
      );
      setSimulateNfc(false);
    }, 1500);
  };

  const debugEmvCard = async () => {
    setIsReading(true);
    setTagContent("Debugging card...");

    try {
      // Request ISO-DEP technology
      await NfcManager.requestTechnology(NfcTech.IsoDep);

      // Step 1: Try PPSE
      const SELECT_PPSE_HEX = "00A404000E325041592E5359532E4444463031";
      const SELECT_PPSE_BYTES = hexToBytes(SELECT_PPSE_HEX);

      console.log("Trying PPSE...");
      let ppseResponse;
      try {
        ppseResponse = await NfcManager.isoDepHandler.transceive(
          SELECT_PPSE_BYTES
        );
        const ppseHex = bytesToHex(ppseResponse);
        console.log("PPSE Response (hex):", ppseHex);

        // Try to parse AIDs from PPSE
        const aidsFromPpse = parseAidsFromPpseDebug(ppseHex);
        console.log("AIDs from PPSE:", aidsFromPpse);

        if (aidsFromPpse.length > 0) {
          setTagContent(
            `✅ PPSE Found!\n` +
              `Response: ${ppseHex}\n` +
              `AIDs found: ${aidsFromPpse.join(", ")}\n\n` +
              `Trying each AID...`
          );

          // Try each found AID
          for (const aid of aidsFromPpse) {
            try {
              const selectCmd = `00A4040007${aid}`;
              const selectBytes = hexToBytes(selectCmd);
              const aidResponse = await NfcManager.isoDepHandler.transceive(
                selectBytes
              );
              const aidResponseHex = bytesToHex(aidResponse);

              console.log(`AID ${aid} response:`, aidResponseHex);

              // If success (response 9000 or 61xx), we found the payment app
              if (
                aidResponseHex.endsWith("9000") ||
                /^61/.test(aidResponseHex)
              ) {
                setTagContent(
                  (prev) => prev + `\n✅ Found working AID: ${aid}`
                );
                return await processWithAid(aid);
              }
            } catch (e) {
              console.log(`AID ${aid} failed:`, e.message);
            }
          }
        }
      } catch (ppseError) {
        console.log("PPSE command failed:", ppseError);
        setTagContent(`❌ PPSE command failed\nCard may not be a payment card`);
      }

      // Step 2: If PPSE failed, try direct AID selection
      setTagContent((prev) => prev + `\n\nTrying direct AID selection...`);

      // Common payment AIDs
      const commonAids = [
        "A0000000041010", // Visa
        "A0000000031010", // MasterCard
        "A00000002501", // American Express
        "A0000001523010", // Discover
        "A0000002771010", // JCB
        "A0000003241010", // Interac
        "A0000000651010", // RuPay
        "A0000000030000", // Maestro (old)
        "A0000000043060", // Visa Electron
        "A0000000042203", // Visa Debit
        "A0000000049999", // Visa test
        "A000000003101001", // MasterCard contactless
      ];

      for (const aid of commonAids) {
        try {
          const selectCmd = `00A4040007${aid}`;
          const selectBytes = hexToBytes(selectCmd);
          console.log(`Trying AID: ${aid}`);

          const aidResponse = await NfcManager.isoDepHandler.transceive(
            selectBytes
          );
          const aidResponseHex = bytesToHex(aidResponse);

          console.log(`AID ${aid} response:`, aidResponseHex);

          if (
            aidResponseHex.endsWith("9000") ||
            /^61/.test(aidResponseHex) ||
            aidResponseHex.endsWith("6A82")
          ) {
            setTagContent(
              (prev) => prev + `\n✅ AID ${aid} responded: ${aidResponseHex}`
            );

            // Try to read basic card info
            try {
              const gpoCmd = "80A800000200";
              const gpoBytes = hexToBytes(gpoCmd);
              const gpoResponse = await NfcManager.isoDepHandler.transceive(
                gpoBytes
              );
              const gpoHex = bytesToHex(gpoResponse);
              setTagContent((prev) => prev + `\nGPO Response: ${gpoHex}`);
            } catch (gpoError) {
              console.log("GPO failed:", gpoError);
            }

            // Try to read a record
            try {
              const readCmd = "00B2010C00";
              const readBytes = hexToBytes(readCmd);
              const readResponse = await NfcManager.isoDepHandler.transceive(
                readBytes
              );
              const readHex = bytesToHex(readResponse);
              setTagContent((prev) => prev + `\nRead Response: ${readHex}`);

              // Try to parse PAN
              const pan = extractPanFromAnywhere(readHex);
              if (pan) {
                setTagContent((prev) => prev + `\n\n🎉 Found PAN: ${pan}`);
                setCardData({
                  pan: pan,
                  maskedPan: maskCardNumber(pan),
                  cardType: detectCardType(pan),
                });
                return;
              }
            } catch (readError) {
              console.log("Read failed:", readError);
            }

            return;
          }
        } catch (e) {
          console.log(`AID ${aid} error:`, e.message);
        }
      }

      // Step 3: Try to read card without AID selection (some cards allow this)
      setTagContent((prev) => prev + `\n\nTrying to read without AID...`);

      try {
        // Try GET DATA command for PAN
        const getDataCmd = "80CA9F1700"; // Get application data
        const getDataBytes = hexToBytes(getDataCmd);
        const dataResponse = await NfcManager.isoDepHandler.transceive(
          getDataBytes
        );
        const dataHex = bytesToHex(dataResponse);
        setTagContent((prev) => prev + `\nGET DATA Response: ${dataHex}`);
      } catch (dataError) {
        console.log("GET DATA failed:", dataError);
      }

      // Step 4: Try to read UID and basic info
      setTagContent((prev) => prev + `\n\n🔍 Card UID/ATQA/SAK info only`);

      throw new Error(
        "No payment application found. This might not be a payment card."
      );
    } catch (error) {
      console.error("Debug error:", error);
      setTagContent((prev) => prev + `\n\n❌ Final error: ${error.message}`);
    } finally {
      setIsReading(false);
      NfcManager.cancelTechnologyRequest();
    }
  };

  const identifyCardType = async () => {
    setIsReading(true);
    setTagContent("Identifying card type...");

    try {
      // Get basic tag info
      await NfcManager.requestTechnology([
        NfcTech.NfcA,
        NfcTech.IsoDep,
        NfcTech.NfcB,
      ]);
      const tag = await NfcManager.getTag();

      console.log("Full tag data:", JSON.stringify(tag, null, 2));

      let cardInfo = `📱 CARD ANALYSIS REPORT\n\n`;

      // 1. UID
      if (tag.id) {
        cardInfo += `UID: ${tag.id}\n`;

        // Analyze UID pattern
        const uid = tag.id;
        if (uid.length === 8) cardInfo += `UID Type: Probably MIFARE Classic\n`;
        if (uid.length === 14)
          cardInfo += `UID Type: Probably MIFARE DESFire\n`;
        if (uid.length === 7) cardInfo += `UID Type: Short UID\n`;
      }

      // 2. Tech Types
      if (tag.techTypes) {
        cardInfo += `\nSupported Technologies:\n`;
        tag.techTypes.forEach((tech) => {
          cardInfo += `  • ${tech}\n`;

          // Analyze tech types
          if (tech.includes("IsoDep")) {
            cardInfo += `    → EMV/Payment capable (ISO 14443-4)\n`;
          }
          if (tech.includes("NfcA")) {
            cardInfo += `    → NFC Type A (MIFARE, etc.)\n`;
          }
          if (tech.includes("NfcB")) {
            cardInfo += `    → NFC Type B (Smart Cards)\n`;
          }
          if (tech.includes("Ndef")) {
            cardInfo += `    → NDEF data storage\n`;
          }
        });
      }

      // 3. Try to read what's actually on the card
      cardInfo += `\n🔍 Trying to read card content...\n`;

      // Try NDEF first (simple data cards)
      try {
        await NfcManager.cancelTechnologyRequest();
        await NfcManager.requestTechnology(NfcTech.Ndef);
        const ndefTag = await NfcManager.getTag();

        if (ndefTag.ndefMessage) {
          cardInfo += `\n✅ NDEF DATA FOUND:\n`;
          ndefTag.ndefMessage.forEach((record, index) => {
            try {
              const text = Ndef.text.decodePayload(record.payload);
              cardInfo += `Record ${index + 1}: ${text}\n`;
            } catch {
              cardInfo += `Record ${index + 1}: [Binary data]\n`;
            }
          });
          cardInfo += `\n❌ This is NOT a payment card\n`;
          cardInfo += `It's an NFC tag with text/data`;
          setTagContent(cardInfo);
          return;
        }
      } catch (ndefError) {
        cardInfo += `No NDEF data found\n`;
      }

      // Try ISO-DEP/EMV
      try {
        await NfcManager.cancelTechnologyRequest();
        await NfcManager.requestTechnology(NfcTech.IsoDep);

        // Send basic SELECT command
        const SELECT_MF = "00A40000023F00"; // Select Master File
        const bytes = hexToBytes(SELECT_MF);

        const response = await NfcManager.isoDepHandler.transceive(bytes);
        const responseHex = bytesToHex(response);

        cardInfo += `\nISO-DEP Response: ${responseHex}\n`;

        if (responseHex.endsWith("9000")) {
          cardInfo += `✅ Smart Card detected\n`;

          // Try to identify card type by response
          if (responseHex.includes("6A82")) {
            cardInfo += `File not found - standard EMV response\n`;
            cardInfo += `👑 This COULD be a payment card!\n`;
            cardInfo += `Try with a real Visa/MasterCard\n`;
          }
        }
      } catch (isoDepError) {
        cardInfo += `\nISO-DEP error: ${isoDepError.message}\n`;

        if (isoDepError.message.includes("not supported")) {
          cardInfo += `\n📌 CONCLUSION:\n`;
          cardInfo += `This is an NFC-A card (MIFARE/other)\n`;
          cardInfo += `NOT an EMV payment card\n`;
          cardInfo += `Payment cards use ISO-DEP technology`;
        }
      }

      // Final analysis
      cardInfo += `\n📊 FINAL ANALYSIS:\n`;

      if (tag.techTypes && tag.techTypes.some((t) => t.includes("IsoDep"))) {
        cardInfo += `• Has EMV capability ✓\n`;
        cardInfo += `• Might be payment card\n`;
        cardInfo += `• Try different AIDs or bank card\n`;
      } else {
        cardInfo += `• No EMV capability ✗\n`;
        cardInfo += `• NOT a payment card\n`;
        cardInfo += `• This is likely an:\n`;
        cardInfo += `  - Access card\n`;
        cardInfo += `  - Transport card\n`;
        cardInfo += `  - Loyalty card\n`;
        cardInfo += `  - ID card\n`;
      }

      cardInfo += `\n💡 TIP: Use a real Visa/MasterCard\nwith contactless symbol: ⎘⎘⎘`;

      setTagContent(cardInfo);
    } catch (error) {
      setTagContent(`Error analyzing card: ${error.message}`);
    } finally {
      setIsReading(false);
      NfcManager.cancelTechnologyRequest();
    }
  };
  console.log("TAG CONTENT: ", tagContent);

  const readMasterCard = async () => {
    setIsReading(true);
    setTagContent("Reading MasterCard...\nHold card steady");

    try {
      // Request ISO-DEP technology
      await NfcManager.requestTechnology(NfcTech.IsoDep);

      let report = "🟡 Reading MasterCard...\n\n";

      // Step 1: Try PPSE (standard entry point)
      report += "1. Trying PPSE... ";
      try {
        const ppseBytes = hexToBytes("00A404000E325041592E5359532E4444463031");
        const ppseResponse = await NfcManager.isoDepHandler.transceive(
          ppseBytes
        );
        console.log("PPPSE: ", ppseResponse);
        const ppseHex = bytesToHex(ppseResponse);

        if (ppseHex.endsWith("9000") || ppseHex.includes("6A82")) {
          report += `✅ Success (${ppseHex})\n`;
        } else {
          report += `❌ Failed (${ppseHex})\n`;
        }
      } catch (e) {
        report += `❌ Error: ${e.message}\n`;
      }

      // Step 2: Try MasterCard AIDs (updated list)
      const mastercardAIDs = [
        "A000000004", // MasterCard short
        "A0000000040000", // MasterCard
        "A0000000041010", // MasterCard Credit
        "A0000000049999", // MasterCard test
        "A0000000043060", // MasterCard Debit
        "A0000000046000", // MasterCard Maestro
        "A000000005", // MasterCard World
        "A0000000050000", // MasterCard World
        "A0000000050001", // Maestro
        "A0000000050002", // Cirrus
        "A0000000050003", // MasterCard Premium
        "A000000003", // MasterCard (alternate)
        "A0000000030000", // MasterCard (alternate)
        "A0000000031010", // MasterCard contactless
        "A0000000032010", // MasterCard debit contactless
      ];

      report += "\n2. Trying MasterCard AIDs:\n";
      let selectedAID = null;

      for (const aid of mastercardAIDs) {
        try {
          // Format: 00A40400[Len][AID]
          const len = (aid.length / 2).toString(16).padStart(2, "0");
          const selectCmd = `00A40400${len}${aid}`;
          const cmdBytes = hexToBytes(selectCmd);

          const response = await NfcManager.isoDepHandler.transceive(cmdBytes);
          const responseHex = bytesToHex(response);

          report += `   • ${aid}: ${responseHex}\n`;

          // Check for success
          if (responseHex.endsWith("9000") || responseHex.startsWith("61")) {
            selectedAID = aid;
            report += `     ✅ SELECTED\n`;
            break;
          }
        } catch (e) {
          report += `   • ${aid}: Error\n`;
        }
      }

      if (!selectedAID) {
        // Try generic SELECT
        report += "\n3. Trying generic SELECT... ";
        try {
          const selectBytes = hexToBytes("00A40000023F00"); // Select MF
          const response = await NfcManager.isoDepHandler.transceive(
            selectBytes
          );
          report += `Response: ${bytesToHex(response)}\n`;
        } catch (e) {
          report += `Error: ${e.message}\n`;
        }

        throw new Error("Could not select MasterCard application");
      }

      report += `\n3. Selected AID: ${selectedAID}\n`;

      // Step 3: Get Processing Options
      report += "4. Getting Processing Options... ";
      try {
        // Try different GPO commands
        const gpoCommands = [
          "80A80000", // Standard GPO
          "00A80000", // Alternate GPO
          "80A8000000", // GPO with P1=00
        ];

        let gpoResponseHex = "";
        for (const cmd of gpoCommands) {
          try {
            const fullCmd = cmd.length === 8 ? cmd + "00" : cmd;
            const gpoBytes = hexToBytes(fullCmd);
            const response = await NfcManager.isoDepHandler.transceive(
              gpoBytes
            );
            gpoResponseHex = bytesToHex(response);
            report += `✅ (${cmd}: ${gpoResponseHex})\n`;
            break;
          } catch (e) {
            continue;
          }
        }

        if (!gpoResponseHex) {
          report += "❌ All GPO commands failed\n";
        }
      } catch (e) {
        report += `❌ Error: ${e.message}\n`;
      }

      // Step 4: Try to read records
      report += "\n5. Reading records:\n";

      // Try different record reading approaches
      const readAttempts = [
        { cmd: "00B2010C00", desc: "Record 1, SFI 1" },
        { cmd: "00B2020C00", desc: "Record 2, SFI 1" },
        { cmd: "00B2011400", desc: "Record 1, SFI 2" },
        { cmd: "00B2021400", desc: "Record 2, SFI 2" },
        { cmd: "00B2011C00", desc: "Record 1, SFI 3" },
        { cmd: "00B2021C00", desc: "Record 2, SFI 3" },
        { cmd: "00B2010400", desc: "Record 1, SFI 0" },
        { cmd: "00B2020400", desc: "Record 2, SFI 0" },
      ];

      let panFound = null;

      for (const attempt of readAttempts) {
        try {
          const readBytes = hexToBytes(attempt.cmd);
          const response = await NfcManager.isoDepHandler.transceive(readBytes);
          const responseHex = bytesToHex(response);

          report += `   • ${attempt.desc}: ${responseHex.substring(0, 50)}${
            responseHex.length > 50 ? "..." : ""
          }\n`;

          // Try to extract PAN
          const pan = extractMasterCardPAN(responseHex);
          if (pan && !panFound) {
            panFound = pan;
            report += `     🎉 FOUND PAN: ${pan}\n`;
          }

          // Also look for other data
          const expiry = extractExpiry(responseHex);
          if (expiry) {
            report += `     📅 Expiry: ${expiry}\n`;
          }

          const name = extractCardholderName(responseHex);
          if (name) {
            report += `     👤 Name: ${name}\n`;
          }
        } catch (e) {
          report += `   • ${attempt.desc}: Error\n`;
        }

        if (panFound) break;
      }

      // Step 5: If no PAN found, try GET DATA commands
      if (!panFound) {
        report += "\n6. Trying GET DATA commands:\n";

        const getDataCommands = [
          { tag: "9F17", cmd: "80CA9F1700", desc: "PIN counter" },
          { tag: "9F20", cmd: "80CA9F2000", desc: "Track 2" },
          { tag: "5A", cmd: "80CA5A0000", desc: "PAN" },
          { tag: "5F20", cmd: "80CA5F2000", desc: "Cardholder name" },
          { tag: "5F24", cmd: "80CA5F2400", desc: "Expiry" },
          { tag: "9F6B", cmd: "80CA9F6B00", desc: "Track 1" },
          { tag: "57", cmd: "80CA570000", desc: "Track 2 equivalent" },
        ];

        for (const gd of getDataCommands) {
          try {
            const cmdBytes = hexToBytes(gd.cmd);
            const response = await NfcManager.isoDepHandler.transceive(
              cmdBytes
            );
            const responseHex = bytesToHex(response);

            report += `   • ${gd.desc} (${gd.tag}): ${responseHex}\n`;

            if (gd.tag === "5A" || gd.tag === "57") {
              const pan = extractMasterCardPAN(responseHex);
              if (pan) panFound = pan;
            }
          } catch (e) {
            report += `   • ${gd.desc}: Error\n`;
          }
        }
      }

      // Final report
      if (panFound) {
        report += `\n✅ MASTERCARD READ SUCCESSFUL!\n`;
        report += `PAN: ${maskCardNumber(panFound)}\n`;
        report += `Full: ${formatCardNumber(panFound)}\n`;
        report += `Type: MasterCard\n`;

        // Store card data
        setCardData({
          pan: panFound,
          maskedPan: maskCardNumber(panFound),
          cardType: "MasterCard",
          rawData: report,
        });
      } else {
        report += `\n⚠️ PAN not found, but MasterCard detected\n`;
        report += `Possible reasons:\n`;
        report += `• Card security restrictions\n`;
        report += `• Contactless disabled\n`;
        report += `• Need PIN verification first\n`;
        report += `• Try transaction in payment mode\n`;
      }

      setTagContent(report);
    } catch (error) {
      setTagContent(
        `❌ MasterCard read error: ${error.message}\n\nTry:\n1. Different card position\n2. Hold for 5+ seconds\n3. Enable contactless in bank app`
      );
    } finally {
      setIsReading(false);
      NfcManager.cancelTechnologyRequest();
    }
  };

  // MasterCard-specific PAN extractor
  const extractMasterCardPAN = (hexResponse) => {
    // Remove status bytes
    let cleanHex = hexResponse.replace(/9000$|6[0-9A-F]{2}$/, "");

    // MasterCard PAN can be in different formats

    // 1. Look for tag 5A (PAN)
    const panMatch = cleanHex.match(/5A(\d{2})([\dA-F]+?)(F*)/i);
    if (panMatch) {
      const length = parseInt(panMatch[1], 16) * 2; // Expected length in hex chars
      let panHex = panMatch[2];

      // Take only the expected length
      panHex = panHex.substring(0, length);

      // Convert hex to decimal PAN
      let pan = "";
      for (let i = 0; i < panHex.length; i += 2) {
        const hexByte = panHex.substr(i, 2);
        // MasterCard PAN is often BCD encoded
        const decimal = parseInt(hexByte, 16).toString().padStart(2, "0");
        pan += decimal;
      }

      // Clean up
      pan = pan.replace(/\D/g, "");

      // MasterCard PANs start with 5 and are 16 digits
      if (pan.startsWith("5") && pan.length === 16) {
        return pan;
      }
    }

    // 2. Look for track 2 data (tag 57)
    const track2Match = cleanHex.match(/57(\d{2})([\dA-F]+)/i);
    if (track2Match) {
      const track2Hex = track2Match[2];
      let track2 = "";

      // Convert hex to ASCII
      for (let i = 0; i < track2Hex.length; i += 2) {
        track2 += String.fromCharCode(parseInt(track2Hex.substr(i, 2), 16));
      }

      // MasterCard track2 format: PAN=YYMM...
      const panMatch = track2.match(/^(\d+)=/);
      if (panMatch) {
        const pan = panMatch[1];
        if (pan.startsWith("5") && pan.length === 16) {
          return pan;
        }
      }
    }

    // 3. Look for raw PAN in hex (BCD encoded)
    const bcdMatch = cleanHex.match(/(5[0-9A-F]{30,38})/);
    if (bcdMatch) {
      let panHex = bcdMatch[1];
      let pan = "";

      for (let i = 0; i < panHex.length; i += 2) {
        pan += parseInt(panHex.substr(i, 2), 16).toString().padStart(2, "0");
      }

      pan = pan.replace(/\D/g, "");
      if (pan.startsWith("5") && pan.length >= 16) {
        return pan.substring(0, 16); // Take first 16 digits
      }
    }

    return null;
  };

  // Format card number with spaces
  const formatCardNumber = (pan) => {
    if (!pan || pan.length !== 16) return pan;
    return `${pan.substr(0, 4)} ${pan.substr(4, 4)} ${pan.substr(
      8,
      4
    )} ${pan.substr(12, 4)}`;
  };

  // Mask card number
  const maskCardNumber = (pan) => {
    if (!pan || pan.length < 4) return pan;
    return `**** **** **** ${pan.substr(-4)}`;
  };

  // Extract expiry
  const extractExpiry = (hex) => {
    const expiryMatch = hex.match(/5F24(\d{2})([\dA-F]{4})/);
    if (expiryMatch) {
      const expiryHex = expiryMatch[2];
      const yy = expiryHex.substring(0, 2);
      const mm = expiryHex.substring(2, 4);
      return `${mm}/${yy}`;
    }
    return null;
  };

  // Extract cardholder name
  const extractCardholderName = (hex) => {
    const nameMatch = hex.match(/5F20(\d{2})([\dA-F]+)/);
    if (nameMatch) {
      const nameHex = nameMatch[2];
      let name = "";
      for (let i = 0; i < nameHex.length; i += 2) {
        name += String.fromCharCode(parseInt(nameHex.substr(i, 2), 16));
      }
      return name.trim();
    }
    return null;
  };
  // Simple PAN extractor from any hex response
  const extractPanFromAnywhere = (hex) => {
    // Look for PAN patterns in hex
    const patterns = [
      // Tag 5A (PAN)
      /5A(\d{2})([\dA-F]+?)(F*)(?=9F|5F|57|$)/i,
      // Any 13-19 digit number in hex (convert to decimal)
      /([\dA-F]{26,38})/i,
      // Track2-like data
      /57(\d{2})([\dA-F]+)/i,
    ];

    for (const pattern of patterns) {
      const match = hex.match(pattern);
      if (match) {
        let potentialPan = match[2] || match[1];
        // Convert hex to decimal if it looks like hex PAN
        if (/^[\dA-F]+$/i.test(potentialPan)) {
          // Remove padding Fs
          potentialPan = potentialPan.replace(/F+$/i, "");
          // Convert hex to decimal if it's all hex digits
          if (/^[\dA-F]+$/i.test(potentialPan)) {
            // If it's hex-encoded decimal, convert each pair
            let decimal = "";
            for (let i = 0; i < potentialPan.length; i += 2) {
              const hexByte = potentialPan.substr(i, 2);
              decimal += parseInt(hexByte, 16).toString();
            }
            potentialPan = decimal;
          }
        }

        // Clean and validate
        potentialPan = potentialPan.replace(/\D/g, "");
        if (potentialPan.length >= 13 && potentialPan.length <= 19) {
          // Luhn check
          if (isValidCardNumber(potentialPan)) {
            return potentialPan;
          }
        }
      }
    }

    return null;
  };

  // Parse PPSE response debug version
  const parseAidsFromPpseDebug = (response) => {
    const aids = [];

    // Just look for any AID-like patterns (4F tag followed by length + value)
    const aidPattern = /4F(\d{2})([\dA-F]{12,})/gi;
    let match;

    while ((match = aidPattern.exec(response)) !== null) {
      const lengthHex = match[1];
      const expectedLength = parseInt(lengthHex, 16) * 2; // In hex characters
      const aidValue = match[2].substr(0, expectedLength);

      if (aidValue && aidValue.length >= 10) {
        // Minimum AID length
        aids.push(aidValue.toUpperCase());
      }
    }

    // Also look for AIDs without proper TLV structure
    const directAidPattern = /A000000[\dA-F]{8}/gi;
    response.match(directAidPattern)?.forEach((aid) => {
      aids.push(aid.toUpperCase());
    });

    return [...new Set(aids)]; // Remove duplicates
  };

  // Add this to your component
  const testCardType = async () => {
    setIsReading(true);
    setTagContent("Testing card type...");

    try {
      // First check what technologies the card supports
      const tag = await NfcManager.getTag();
      let techInfo = "";
      if (tag.techTypes) {
        techInfo = `Tech Types:\n${tag.techTypes.join("\n")}\n\n`;
      }

      if (tag.id) {
        techInfo += `UID: ${tag.id}\n`;
      }

      setTagContent(techInfo + "Testing ISO-DEP...");

      // Try ISO-DEP
      try {
        await NfcManager.requestTechnology(NfcTech.IsoDep);
        setTagContent(
          (prev) => prev + "\n✅ ISO-DEP supported\nTrying PPSE..."
        );

        // Rest of your ISO-DEP testing...
      } catch (isoDepError) {
        setTagContent(
          (prev) => prev + `\n❌ Not ISO-DEP: ${isoDepError.message}`
        );

        // Try NFC-A
        try {
          await NfcManager.requestTechnology(NfcTech.NfcA);
          setTagContent(
            (prev) =>
              prev + "\n✅ NFC-A card (likely MIFARE)\nNot a payment card."
          );
        } catch (nfcAError) {
          setTagContent((prev) => prev + `\n❌ Not NFC-A either`);
        }
      }
    } catch (error) {
      console.error("Test error:", error);
      setTagContent(`Test failed: ${error.message}`);
    } finally {
      setIsReading(false);
      NfcManager.cancelTechnologyRequest();
    }
  };

  // Check NFC support on component mount
  useEffect(() => {
    const checkNfc = async () => {
      const supported = await NfcManager.isSupported();
      if (supported) {
        await new Promise((resolve) => setTimeout(resolve, 5000));
        await NfcManager.start();
        const enabled = await NfcManager.isEnabled();
        setHasNfc(enabled);
        if (!enabled) {
          Alert.alert("NFC Disabled", "Please enable NFC in settings");
        }
      } else {
        setHasNfc(false);
      }
    };

    checkNfc();

    return () => {
      NfcManager.cancelTechnologyRequest();
    };
  }, []);

  // Helper function: Convert hex string to byte array
  const hexToBytes = (hex) => {
    const bytes = [];
    for (let i = 0; i < hex.length; i += 2) {
      bytes.push(parseInt(hex.substr(i, 2), 16));
    }
    return bytes;
  };

  // Helper function: Convert byte array to hex string
  const bytesToHex = (bytes) => {
    return Array.from(bytes, (byte) => {
      return ("0" + (byte & 0xff).toString(16)).slice(-2);
    })
      .join("")
      .toUpperCase();
  };

  // Read EMV Payment Card
  const readEmvCard = async () => {
    setIsReading(true);
    setTagContent("Reading payment card...");

    try {
      // Request ISO-DEP technology for EMV cards
      await NfcManager.requestTechnology(NfcTech.IsoDep);

      // Step 1: SELECT PPSE - Convert hex to byte array
      const SELECT_PPSE_HEX = "00A404000E325041592E5359532E4444463031";
      const SELECT_PPSE_BYTES = hexToBytes(SELECT_PPSE_HEX);

      console.log("Sending SELECT PPSE command...");
      const ppseResponseBytes = await NfcManager.isoDepHandler.transceive(
        SELECT_PPSE_BYTES
      );
      const ppseResponse = bytesToHex(ppseResponseBytes);
      console.log("PPSE Response:", ppseResponse);

      // Step 2: Parse PPSE response to find AID
      let selectedAid = null;
      let aidList = [];

      // Common AIDs for payment cards
      const commonAids = [
        "A0000000041010", // Visa
        "A0000000031010", // MasterCard
        "A00000002501", // American Express
        "A0000001523010", // Discover
      ];

      // First, try to parse AIDs from PPSE response
      try {
        aidList = parseAidsFromPpse(ppseResponse);
        console.log("Parsed AIDs from PPSE:", aidList);
      } catch (e) {
        console.log("Could not parse AIDs from PPSE, using common AIDs");
        aidList = commonAids;
      }

      // Try each AID until one works
      for (const aid of aidList) {
        try {
          const selectCmdHex = `00A4040007${aid}`;
          const selectCmdBytes = hexToBytes(selectCmdHex);
          await NfcManager.isoDepHandler.transceive(selectCmdBytes);
          selectedAid = aid;
          console.log(`Selected AID: ${aid}`);
          break;
        } catch (e) {
          console.log(`AID ${aid} failed:`, e.message);
          continue;
        }
      }

      if (!selectedAid) {
        throw new Error("No supported payment application found");
      }

      // Step 3: GET PROCESSING OPTIONS
      const GPO_CMD_HEX = "80A800000200";
      const GPO_CMD_BYTES = hexToBytes(GPO_CMD_HEX);

      const gpoResponseBytes = await NfcManager.isoDepHandler.transceive(
        GPO_CMD_BYTES
      );
      const gpoResponse = bytesToHex(gpoResponseBytes);
      console.log("GPO Response:", gpoResponse);

      // Step 4: Parse AFL (Application File Locator) from GPO response
      const afl = parseAflFromGpo(gpoResponse);
      console.log("AFL found:", afl);

      // Step 5: Read records based on AFL
      let pan = null;
      let expiry = null;
      let cardholderName = null;

      if (afl && afl.length > 0) {
        for (const aflEntry of afl) {
          const { sfi, firstRecord, lastRecord } = aflEntry;
          console.log(
            `Reading SFI ${sfi}, records ${firstRecord} to ${lastRecord}`
          );

          for (let record = firstRecord; record <= lastRecord; record++) {
            try {
              // P2 = (SFI << 3) | 4
              const p2 = (sfi << 3) | 4;
              const readCmdHex = `00B2${record
                .toString(16)
                .padStart(2, "0")}${p2.toString(16).padStart(2, "0")}00`;
              const readCmdBytes = hexToBytes(readCmdHex);

              const recordResponseBytes =
                await NfcManager.isoDepHandler.transceive(readCmdBytes);
              const recordResponse = bytesToHex(recordResponseBytes);

              // Parse the record
              const parsedData = parseEmvRecord(recordResponse);
              if (parsedData.pan && !pan) pan = parsedData.pan;
              if (parsedData.expiry && !expiry) expiry = parsedData.expiry;
              if (parsedData.cardholderName && !cardholderName)
                cardholderName = parsedData.cardholderName;
            } catch (e) {
              console.log(`Record ${record} read failed:`, e.message);
            }
          }
        }
      }

      // If no PAN found, try reading specific records
      if (!pan) {
        const fallbackRecords = [
          "00B2010C00", // Read Record 1
          "00B2020C00", // Read Record 2
          "00B2011400", // Read Record 1 with SFI 2
        ];

        for (const cmdHex of fallbackRecords) {
          try {
            const cmdBytes = hexToBytes(cmdHex);
            const responseBytes = await NfcManager.isoDepHandler.transceive(
              cmdBytes
            );
            const response = bytesToHex(responseBytes);

            const parsedData = parseEmvRecord(response);
            if (parsedData.pan && !pan) pan = parsedData.pan;
            if (parsedData.expiry && !expiry) expiry = parsedData.expiry;

            if (pan) break;
          } catch (e) {
            console.log(`Fallback command ${cmdHex} failed:`, e.message);
          }
        }
      }

      if (pan) {
        // Clean PAN (remove non-numeric characters)
        pan = pan.replace(/\D/g, "");

        // Validate PAN length
        if (pan.length < 13 || pan.length > 19) {
          throw new Error(`Invalid PAN length: ${pan.length}`);
        }

        const maskedPan = maskCardNumber(pan);
        const expiryDate = expiry ? formatExpiry(expiry) : "MM/YY";
        const cardType = detectCardType(pan);

        const cardInfo = {
          pan: pan,
          maskedPan: maskedPan,
          expiry: expiryDate,
          rawExpiry: expiry,
          cardholderName: cardholderName || "Not Available",
          cardType: cardType,
        };

        setCardData(cardInfo);

        setTagContent(
          `✅ Payment Card Detected\n\n` +
            `Card Type: ${cardType}\n` +
            `Number: ${maskedPan}\n` +
            `Expiry: ${expiryDate}\n` +
            `Cardholder: ${cardholderName || "Not Available"}\n\n` +
            `Tap "Create Payment Method" to proceed`
        );
      } else {
        throw new Error("Could not read card number from the card");
      }
    } catch (error) {
      console.error("EMV read error:", error);
      setTagContent(
        `❌ Error: ${error.message}\n\n` +
          `Make sure:\n` +
          `• You're using a contactless payment card\n` +
          `• NFC is enabled on your phone\n` +
          `• Card is placed correctly\n\n` +
          `Try again or use a different card.`
      );
    } finally {
      setIsReading(false);
      NfcManager.cancelTechnologyRequest();
    }
  };

  // Parse AIDs from PPSE response
  const parseAidsFromPpse = (response) => {
    const aids = [];
    let pos = 0;

    while (pos < response.length) {
      const tag = response.substr(pos, 2);
      pos += 2;

      if (tag === "6F") {
        // FCI Template
        const length = parseInt(response.substr(pos, 2), 16) * 2;
        pos += 2;

        const fciData = response.substr(pos, length);
        let fciPos = 0;

        while (fciPos < fciData.length) {
          const fciTag = fciData.substr(fciPos, 2);
          fciPos += 2;

          if (fciTag === "61") {
            // Application Template
            const appLength = parseInt(fciData.substr(fciPos, 2), 16) * 2;
            fciPos += 2;

            const appData = fciData.substr(fciPos, appLength);
            let appPos = 0;

            while (appPos < appData.length) {
              const appTag = appData.substr(appPos, 2);
              appPos += 2;

              if (appTag === "4F") {
                // AID
                const aidLength = parseInt(appData.substr(appPos, 2), 16) * 2;
                appPos += 2;

                const aid = appData.substr(appPos, aidLength);
                aids.push(aid);
                appPos += aidLength;
              } else {
                // Skip other tags
                const skipLength = parseInt(appData.substr(appPos, 2), 16) * 2;
                appPos += 2 + skipLength;
              }
            }
          } else {
            // Skip other tags
            const skipLength = parseInt(fciData.substr(fciPos, 2), 16) * 2;
            fciPos += 2 + skipLength;
          }
        }
      } else {
        // Skip unknown tags
        const skipLength = parseInt(response.substr(pos, 2), 16) * 2;
        pos += 2 + skipLength;
      }
    }

    return aids;
  };

  // Parse AFL from GPO response
  const parseAflFromGpo = (response) => {
    const afl = [];
    let pos = 0;

    while (pos < response.length) {
      const tag = response.substr(pos, 2);
      pos += 2;

      if (tag === "77") {
        // Response Message Template
        const length = parseInt(response.substr(pos, 2), 16) * 2;
        pos += 2;

        const template = response.substr(pos, length);
        let tempPos = 0;

        while (tempPos < template.length) {
          const tempTag = template.substr(tempPos, 2);
          tempPos += 2;

          if (tempTag === "94") {
            // AFL
            const aflLength = parseInt(template.substr(tempPos, 2), 16);
            tempPos += 2;

            const aflData = template.substr(tempPos, aflLength * 2);

            // Parse AFL entries (4 bytes each)
            for (let i = 0; i < aflData.length; i += 8) {
              const sfiByte = parseInt(aflData.substr(i, 2), 16);
              const sfi = sfiByte >> 3; // First 5 bits
              const firstRecord = parseInt(aflData.substr(i + 2, 2), 16);
              const lastRecord = parseInt(aflData.substr(i + 4, 2), 16);

              if (sfi > 0 && firstRecord > 0 && lastRecord >= firstRecord) {
                afl.push({ sfi, firstRecord, lastRecord });
              }
            }
          } else {
            // Skip other tags
            const skipLength = parseInt(template.substr(tempPos, 2), 16) * 2;
            tempPos += 2 + skipLength;
          }
        }
      } else {
        // Skip unknown tags
        const skipLength = parseInt(response.substr(pos, 2), 16) * 2;
        pos += 2 + skipLength;
      }
    }

    return afl;
  };

  // Parse EMV record
  const parseEmvRecord = (record) => {
    const result = {};
    let pos = 0;

    while (pos < record.length) {
      let tag = record.substr(pos, 2);
      pos += 2;

      // Check for multi-byte tag
      if ((parseInt(tag, 16) & 0x1f) === 0x1f) {
        tag += record.substr(pos, 2);
        pos += 2;
      }

      const length = parseInt(record.substr(pos, 2), 16) * 2;
      pos += 2;

      const value = record.substr(pos, length);
      pos += length;

      switch (tag) {
        case "5A": // PAN (Primary Account Number)
          result.pan = value.replace(/F+$/, "");
          break;

        case "5F24": // Expiration Date (YYMM)
          if (value.length >= 4) {
            result.expiry = value;
          }
          break;

        case "5F20": // Cardholder Name
          result.cardholderName = hexToString(value);
          break;

        case "57": // Track 2 Equivalent Data
          const track2 = hexToString(value);
          // Extract PAN from track2 (PAN=Expiry... or PAN|Expiry...)
          const panMatch = track2.match(/^(\d+)[=|D]/);
          if (panMatch && !result.pan) {
            result.pan = panMatch[1];
          }
          break;
      }
    }

    return result;
  };

  // Convert hex string to ASCII
  const hexToString = (hex) => {
    let str = "";
    for (let i = 0; i < hex.length; i += 2) {
      const charCode = parseInt(hex.substr(i, 2), 16);
      if (charCode >= 32 && charCode <= 126) {
        // Printable ASCII
        str += String.fromCharCode(charCode);
      }
    }
    return str.trim();
  };

  // Create Stripe Payment Method
  const createStripePaymentMethod = async () => {
    console.log("cardData: ", cardData);

    if (!cardData || !cardData.pan) {
      Alert.alert("Error", "No card data available");
      return;
    }

    setPaymentStatus("Creating payment method...");

    try {
      // Parse expiry if available
      // let expMonth = 12;
      // let expYear = 2025;

      // if (cardData.rawExpiry && cardData.rawExpiry.length >= 4) {
      //   expYear = parseInt("20" + cardData.rawExpiry.substring(0, 2));
      //   expMonth = parseInt(cardData.rawExpiry.substring(2, 4));
      // }

      let expMonth, expYear;

      if (cardData.rawExpiry) {
        // Raw expiry could be "1225" (real) or "12/25" (simulated)
        const expiryStr = cardData.rawExpiry.replace("/", "");

        if (expiryStr.length === 4) {
          // Format: YYMM
          expYear = parseInt("20" + expiryStr.substring(0, 2));
          expMonth = parseInt(expiryStr.substring(2, 4));
        } else if (expiryStr.length === 6) {
          // Format: YYYYMM
          expYear = parseInt(expiryStr.substring(0, 4));
          expMonth = parseInt(expiryStr.substring(4, 6));
        }
      } else if (cardData.expiry && cardData.expiry.includes("/")) {
        // Simulated format: "MM/YY" or "MM/YYYY"
        const parts = cardData.expiry.split("/");
        expMonth = parseInt(parts[0]);

        if (parts[1].length === 2) {
          expYear = parseInt("20" + parts[1]);
        } else if (parts[1].length === 4) {
          expYear = parseInt(parts[1]);
        }
      }

      // Default fallback
      expMonth = expMonth || 12;
      expYear = expYear || 2025;

      console.log("Using card details:", {
        number: cardData.pan,
        expMonth,
        expYear,
        cvc: selectedCard.cvc || "123",
      });

      // Create payment method with Stripe
      const { paymentMethod, error } = await createPaymentMethod({
        type: "Card",
        card: {
          number: cardData.pan,
          expMonth: expMonth,
          expYear: expYear,
          cvc: "123", // NFC doesn't provide CVC, using test value
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      console.log("Payment Method created:", paymentMethod.id);
      setPaymentMethodId(paymentMethod.id);
      setPaymentStatus("✅ Payment Method created!");

      // Update display
      setTagContent(
        (prev) =>
          prev +
          `\n\n✅ Payment Method Created!\nID: ${paymentMethod.id}\n\nReady for payment!`
      );

      Alert.alert(
        "Success",
        `Payment method created successfully!\n\nID: ${paymentMethod.id.substring(
          0,
          20
        )}...`,
        [
          { text: "OK" },
          {
            text: "Test Payment",
            onPress: () => testPayment(paymentMethod.id),
          },
        ]
      );
    } catch (error) {
      console.error("Stripe error:", error);
      setPaymentStatus("❌ Failed: " + error.message);
      Alert.alert("Stripe Error", error.message);
    }
  };

  // Test payment
  const testPayment = async (pmId) => {
    setPaymentStatus("Processing test payment...");

    try {
      // For testing, you can use a mock API or your real backend
      // This is a mock implementation - replace with your actual backend
      const mockPaymentResult = {
        success: true,
        message: "Test payment successful!",
        amount: 10.0,
        currency: "USD",
      };

      setTimeout(() => {
        setPaymentStatus("✅ Payment successful!");
        Alert.alert("Success", `Test payment of $10.00 completed!`);

        setTagContent(
          (prev) =>
            prev + `\n\n💳 Payment Processed!\nAmount: $10.00\nStatus: Approved`
        );
      }, 1500);
    } catch (error) {
      console.error("Payment error:", error);
      setPaymentStatus("❌ Payment failed");
      Alert.alert("Payment Error", error.message);
    }
  };

  // Helper functions
  // const maskCardNumber = (pan) => {
  //   if (!pan || pan.length < 4) return pan;
  //   const lastFour = pan.substr(-4);
  //   return `**** **** **** ${lastFour}`;
  // };

  const formatExpiry = (expiryHex) => {
    if (expiryHex && expiryHex.length >= 4) {
      const month = expiryHex.substring(2, 4);
      const year = expiryHex.substring(0, 2);
      return `${month}/${year}`;
    }
    return "MM/YY";
  };

  const detectCardType = (pan) => {
    if (/^4/.test(pan)) return "Visa";
    if (/^5[1-5]/.test(pan)) return "MasterCard";
    if (/^3[47]/.test(pan)) return "American Express";
    if (/^6(?:011|5)/.test(pan)) return "Discover";
    if (/^3(?:0[0-5]|[68])/.test(pan)) return "Diners Club";
    if (/^35/.test(pan)) return "JCB";
    return "Unknown";
  };

  const clearData = () => {
    setCardData(null);
    setPaymentMethodId(null);
    setPaymentStatus("");
    setTagContent(
      'Ready to read payment card...\n\nTap "Read Payment Card" and hold a contactless card to the back of your device.'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>NFC Payment Terminal</Text>

      {hasNfc === false && (
        <Text style={styles.error}>❌ Your device doesn't support NFC</Text>
      )}

      <View style={styles.statusContainer}>
        {paymentMethodId && (
          <View style={styles.paymentMethodContainer}>
            <Text style={styles.paymentMethodLabel}>Payment Method ID:</Text>
            <View style={styles.paymentMethodIdContainer}>
              <Text style={styles.paymentMethodId}>
                {paymentMethodId.substring(0, 24)}...
              </Text>
            </View>
          </View>
        )}

        {paymentStatus ? (
          <Text
            style={[
              styles.paymentStatus,
              paymentStatus.includes("✅") ? styles.success : styles.errorText,
            ]}
          >
            {paymentStatus}
          </Text>
        ) : null}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, isReading && styles.buttonDisabled]}
          onPress={readEmvCard}
          disabled={!hasNfc || isReading}
        >
          {isReading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>
              {cardData ? "Re-read Card" : "Read Payment Card"}
            </Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={testCardType}>
          <Text style={styles.buttonText}>Test Card Type</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={debugEmvCard}>
          <Text style={styles.buttonText}>Debug EMV Card</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#FF9500" }]}
          onPress={identifyCardType}
        >
          <Text style={styles.buttonText}>What Card Is This?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.mastercardButton]}
          onPress={readMasterCard}
          disabled={isReading}
        >
          {isReading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Text style={styles.buttonIcon}>💳</Text>
              <Text style={styles.buttonText}>Read MasterCard</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, simulateNfc && styles.buttonDisabled]}
          onPress={simulateNFCTap}
          disabled={simulateNfc}
        >
          {simulateNfc ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>🔘 Simulate NFC Tap</Text>
          )}
        </TouchableOpacity>
        {cardData && !paymentMethodId && (
          <TouchableOpacity
            style={styles.buttonSecondary}
            onPress={createStripePaymentMethod}
            disabled={!cardData.pan}
          >
            <Text style={styles.buttonText}>Create Payment Method</Text>
          </TouchableOpacity>
        )}
        {paymentMethodId && (
          <TouchableOpacity
            style={styles.buttonSuccess}
            onPress={() => testPayment(paymentMethodId)}
          >
            <Text style={styles.buttonText}>Test Payment $10.00</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.buttonClear} onPress={clearData}>
          <Text style={styles.buttonClearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.tagContent}>
        <Text style={styles.tagText}>
          {tagContent ||
            "Ready to read payment card...\n\nTap 'Read Payment Card' and hold a contactless card to the back of your device."}
        </Text>
      </ScrollView>

      {cardData && (
        <View style={styles.cardInfo}>
          <Text style={styles.cardInfoTitle}>📋 Card Details:</Text>
          <Text style={styles.cardInfoText}>
            Type: {cardData.cardType}
            {"\n"}
            Number: {cardData.maskedPan}
            {"\n"}
            Expiry: {cardData.expiry}
            {"\n"}
            Cardholder: {cardData.cardholderName}
          </Text>
        </View>
      )}

      <View style={styles.instructions}>
        <Text style={styles.instructionsTitle}>📖 Instructions:</Text>
        <Text style={styles.instructionsText}>
          1. Ensure NFC is enabled{"\n"}
          2. Tap "Read Payment Card"{"\n"}
          3. Hold card to phone's NFC area{"\n"}
          4. Wait for card detection{"\n"}
          5. Create payment method{"\n"}
          6. Process test payment
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    paddingTop: topInset,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "600",
  },
  errorText: {
    color: "red",
  },
  success: {
    color: "green",
  },
  statusContainer: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentMethodContainer: {
    marginBottom: 10,
  },
  paymentMethodLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  paymentMethodIdContainer: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 5,
  },
  paymentMethodId: {
    fontSize: 12,
    fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
    color: "#333",
  },
  paymentStatus: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    padding: 10,
    borderRadius: 5,
  },
  buttonContainer: {
    gap: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonSecondary: {
    backgroundColor: "#5856D6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonSuccess: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonClear: {
    backgroundColor: "transparent",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FF3B30",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonClearText: {
    color: "#FF3B30",
    fontSize: 16,
    fontWeight: "600",
  },
  tagContent: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
    minHeight: 120,
    maxHeight: 200,
  },
  tagText: {
    fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
    fontSize: 14,
    lineHeight: 20,
  },
  cardInfo: {
    backgroundColor: "#E8F4FD",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#4DA8FF",
  },
  cardInfoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#0066CC",
  },
  cardInfoText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },
  instructions: {
    backgroundColor: "#FFF8E1",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFD54F",
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#FF8F00",
  },
  instructionsText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#5D4037",
  },
});

export default Nfc;
