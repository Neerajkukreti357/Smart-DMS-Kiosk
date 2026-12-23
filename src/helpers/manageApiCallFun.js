import { ShowAlertMessage, popTypes } from "./showAlertMessage";
import {
  decryptPayload,
  encryptPayload,
  setApiLoaderOff,
  setApiLoaderOn,
  setLoaderOff,
  setLoaderOn,
  setMainLoadValue,
} from "./commonFunctions";

import networkUtils from "./networkUtils";
import { setMainLoad } from "../redux/slices/globalSlice";

export const managerApiCall = async (
  initialCall,
  payload,
  onSuccess,
  onFail = () => {},
  apiType = null
) => {
  const isConnected = await networkUtils();
  if (isConnected) {
    try {
      if (!apiType) {
        setApiLoaderOn();
      }

      const response = await initialCall(payload || "");
      console.log("API RESPONSE COMMING ", payload, response);

      if (response?.data?.success) onSuccess(response.data, payload);
      else if (
        response?.error &&
        (response?.error?.status == 403 || response?.error?.status == 401)
      ) {
        ShowAlertMessage(response?.error?.data?.message, popTypes.error);

        onFail(response?.error?.data?.message);

        // onLogout();
      } else {
        if (response?.error?.status === "FETCH_ERROR") {
          console.log("Feth error", response);

          ShowAlertMessage("Server Error.", popTypes.error);
        } else {
          ShowAlertMessage(response?.error?.data?.message, popTypes.error);
        }
      }
    } catch (err) {
      console.log("error: ", err);
      ShowAlertMessage("Something went wrong!", popTypes.error);
    } finally {
      setMainLoadValue();
      if (!apiType) {
        setApiLoaderOff();
      }
    }
  } else {
    setMainLoadValue();

    ShowAlertMessage(
      "Please check your internet connection.",
      popTypes.error
      // 5000
    );
  }
};

// export const managerApiCall = async (
//   initialCall,
//   payload,
//   onSuccess,
//   onFail = () => {},
//   apiType = null
// ) => {
//   const isConnected = await networkUtils();

//   if (isConnected) {
//     try {
//       if (!apiType) setApiLoaderOn();

//       const encryptedPayload = encryptPayload(payload || "");

//       const response = await initialCall({ payload: encryptedPayload }); // Send encrypted payload
//       // console.log("API RESPONSE COMMING ", response);

//       // Attempt to decrypt response data if it's encrypted
//       let decryptedData = null;
//       if (typeof response?.data === "string") {
//         decryptedData = decryptPayload(response?.data);
//       }

//       // Check if the decrypted data indicates success
//       if (decryptedData?.success) {
//         onSuccess(decryptedData, payload);
//       } else if (
//         response?.error &&
//         (response?.error?.status == 403 || response?.error?.status == 401)
//       ) {
//         ShowAlertMessage(response?.error?.data?.message, popTypes.error);
//         onFail(response?.error?.data);
//       } else {
//         if (response?.error?.status === "FETCH_ERROR") {
//           ShowAlertMessage("Server Error.", popTypes.error);
//         } else {
//           ShowAlertMessage(response?.error?.data?.message, popTypes.error);
//         }
//       }
//     } catch (err) {
//       console.log("error: ", err);
//       ShowAlertMessage("Something went wrong!", popTypes.error);
//     } finally {
//       setMainLoadValue();
//       if (!apiType) setApiLoaderOff();
//     }
//   } else {
//     setMainLoadValue();
//     ShowAlertMessage(
//       "Please check your internet connection.",
//       popTypes.error,
//       5000
//     );
//   }
// };
