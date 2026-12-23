import {
  apiLoadingOff,
  apiLoadingOn,
  loadingOff,
  loadingOn,
  setMainLoad,
  setPaymentModal,
  setReceiptModalVisible,
} from "../redux/slices/globalSlice";

import CryptoJS from "crypto-js";
import { Platform } from "react-native";
import { Config as envConfig } from "react-native-config";
import store from "../redux/store";
import { initialWindowMetrics } from "react-native-safe-area-context";

const imageObj = {
  ["live"]: envConfig.API_BASE_URL_LIVE_IMAGE,
  ["secretKey"]: envConfig.SECRET_KEY,
};
const orgName = envConfig.ORG_NAME;
// const orgName = "lastTestAdmin";
// const orgName = "vric";

// Reusable dispatch function
const dispatch = (action) => {
  store.dispatch(action);
};

export const setLoaderOn = () => dispatch(loadingOn());

export const setLoaderOff = () => dispatch(loadingOff());

export const setApiLoaderOn = () => dispatch(apiLoadingOn());

export const topInset = initialWindowMetrics?.insets.top || 0;
export const bottomInset = initialWindowMetrics?.insets.bottom || 0;

export const setApiLoaderOff = () => dispatch(apiLoadingOff());
export const paymentModalVisible = (arg) => dispatch(setPaymentModal(arg));
export const receiptModalOnOff = (arg) => dispatch(setReceiptModalVisible(arg));
export const setMainLoadValue = () => dispatch(setMainLoad(true));
export const getImageUrl = (url) => {
  return {
    uri: imageObj["live"] + url,
    // uri: "http://192.168.3.176:5003/" + url,
    // uri: "https://4552-1-6-98-142.ngrok-free.app/" + url,
    // uri: "https://apiorg.karobari.us:4000/" + url, // live
  };
};
export const isIOS = Platform.OS === "ios";

export const debounce = (callback = () => {}, delay = 500) => {
  let value = false;
  if (timerId) {
    clearTimeout(timerId);
  }
  timerId = setTimeout(() => {
    value = callback();
  }, delay);
  return value;
};

export function timeAfter(dateStr) {
  const dateObj = new Date(dateStr);
  const currentDate = new Date();

  const diffInMs = dateObj - currentDate;
  if (diffInMs <= 0) {
    return `Ended on ${dateObj.toLocaleDateString()}`;
  }
  const seconds = Math.floor(diffInMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) {
    return `${years} year${years > 1 ? "s" : ""} left`;
  } else if (months > 0) {
    return `${months} month${months > 1 ? "s" : ""} left`;
  } else if (days > 0) {
    return `${days} day${days > 1 ? "s" : ""} left`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""} left`;
  } else if (minutes > 0) {
    return `${minutes} minute${minutes > 1 ? "s" : ""} left`;
  } else {
    return `${seconds} second${seconds > 1 ? "s" : ""} left`;
  }
}

export function eventTimeStatus(startDateStr, endDateStr) {
  const now = new Date();
  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);

  // 1️⃣ Before Event Starts
  if (now < startDate) {
    return "Campaign hasn’t started yet";
  }

  // 2️⃣ After Event Ends
  if (now > endDate) {
    return "Campaign has ended";
  }

  // 3️⃣ Event Running → Show time left
  const diffInMs = endDate - now;

  const seconds = Math.floor(diffInMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) {
    return `${years} year${years > 1 ? "s" : ""} left`;
  } else if (months > 0) {
    return `${months} month${months > 1 ? "s" : ""} left`;
  } else if (days > 0) {
    return `${days} day${days > 1 ? "s" : ""} left`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""} left`;
  } else if (minutes > 0) {
    return `${minutes} minute${minutes > 1 ? "s" : ""} left`;
  } else {
    return `${seconds} second${seconds > 1 ? "s" : ""} left`;
  }
}

export const convertToISOString = (dateObj) => {
  if (!dateObj?.timestamp) {
    throw new Error("Invalid date object: Missing 'timestamp'");
  }
  return new Date(dateObj?.timestamp)?.toISOString();
};

// Encrypt any object
export const encryptPayload = (data) => {
  const passphrase = CryptoJS.enc.Utf8.parse(imageObj["secretKey"]);
  const iv = CryptoJS.enc.Utf8.parse(imageObj["secretKey"]);
  return CryptoJS.AES.encrypt(JSON.stringify(data), passphrase, {
    mode: CryptoJS.mode.CBC,
    iv: iv,
    padding: CryptoJS.pad.Pkcs7,
  }).toString();
};
export const decryptPayload = (ciphertext) => {
  const passphrase = CryptoJS.enc.Utf8.parse(imageObj["secretKey"]);
  const iv = CryptoJS.enc.Utf8.parse(imageObj["secretKey"]);
  return JSON.parse(
    CryptoJS.AES.decrypt(ciphertext, passphrase, {
      mode: CryptoJS.mode.CBC,
      iv: iv,
      padding: CryptoJS.pad.Pkcs7,
    }).toString(CryptoJS.enc.Utf8)
  );
};
