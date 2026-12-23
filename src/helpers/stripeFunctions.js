import { decryptPayload, encryptPayload } from "./commonFunctions";

import Decimal from "decimal.js";
import { apiEndPoints } from "../redux/services/apiEndPoint";
import axios from "axios";
import { Config as envConfig } from "react-native-config";
import {
  setConnectionToken,
  setPaymentDetail,
} from "../redux/slices/globalSlice";
import store from "../redux/store";

const BaseUrlObj = {
  ["live"]: envConfig.API_BASE_URL_LIVE,
  ["orgName"]: envConfig.ORG_NAME,
  ["machineLabel"]: envConfig.MACHINE_LABEL,
  // ["orgName"]: "lastTestAdmin",
  // ["orgName"]: "vric",
};
const machineLabel = envConfig.MACHINE_LABEL;

console.log(BaseUrlObj, "base========");

let latestPaymentDetail = store.getState().global?.paymentDetail;
let latestPaymentMethod = store.getState().global?.paymentMethod;
let latestIsCampaign = store.getState().global?.isCampaign;

store.subscribe(() => {
  const state = store.getState().global;

  const currentPaymentDetail = state?.paymentDetail;
  const currentPaymentMethod = state?.paymentMethod;
  const currentIsCampaign = state?.isCampaign;

  if (currentPaymentDetail !== latestPaymentDetail) {
    latestPaymentDetail = currentPaymentDetail;

    // handle updated latestPaymentDetail
  }

  if (currentPaymentMethod !== latestPaymentMethod) {
    latestPaymentMethod = currentPaymentMethod;

    // handle updated paymentMethod
  }

  if (currentIsCampaign !== latestIsCampaign) {
    latestIsCampaign = currentIsCampaign;

    // handle updated isCampaign
  }
});

export const fetchConnectionToken = async (payload) => {
  // console.log(
  //   "pppppppp: ",
  //   BaseUrlObj["machineLabel"],
  //   latestPaymentDetail?.categoryId,
  // );
  try {
    // if (!latestPaymentDetail?.machineLabel && !latestPaymentDetail?.categoryId)
    //   return;
    const response = await axios.post(
      // `https://4552-1-6-98-142.ngrok-free.app/api/v1/${apiEndPoints.connectionToken}`
      // `http://192.168.3.179:5002/api/v1/${apiEndPoints.connectionToken}`
      // `https://apiorg.karobari.us:4000/api/v1/${apiEndPoints.connectionToken}`
      BaseUrlObj["live"] + apiEndPoints.connectionToken,
      {
        machineLabel: BaseUrlObj["machineLabel"],
        categoryId: latestPaymentDetail?.categoryId,
      },
    );
    const data = response;
    // console.log(data, "theToken");

    if (!data) {
      throw Error("No data in response from ConnectionToken endpoint");
    }

    if (!data?.data) {
      throw Error("Missing `secret` in ConnectionToken JSON response");
    }
    console.log("theToken====", data?.data?.data);

    return data?.data?.data;
  } catch (e) {
    console.error("Error fetching connection token:", e);
  }
};

export const fetchPaymentIntent = async (email, amount) => {
  console.log("============", amount);
  const payload = latestIsCampaign
    ? latestPaymentDetail?.isPledge
      ? {
          email: latestPaymentDetail?.email,
          amount: new Decimal(amount).toString(),
          isTerminal: true,
          paymentMethod: [latestPaymentMethod],
          name: latestPaymentDetail?.name,
          phone: latestPaymentDetail?.phone,
          countryCode: latestPaymentDetail?.countryCode,
          campaignId: latestPaymentDetail?.campaignId,
          frequency: "pledge",
          isSubmit: true,
          ids: latestPaymentDetail?.ids,
          isAll: latestPaymentDetail?.isAll,
          pledgeId: latestPaymentDetail?.pledgeId,
          mailOption: latestPaymentDetail?.mailOption,
          smsOption: latestPaymentDetail?.smsOption,
          source: machineLabel,
          // source: "KIOSK",
        }
      : {
          email: latestPaymentDetail?.email,
          amount: new Decimal(amount).toString(),
          isTerminal: true,
          paymentMethod: [latestPaymentMethod],
          name: latestPaymentDetail?.name,
          phone: latestPaymentDetail?.phone,
          countryCode: latestPaymentDetail?.countryCode,
          campaignId: latestPaymentDetail?.campaignId,
          frequency: "donate",
          mailOption: latestPaymentDetail?.mailOption,
          smsOption: latestPaymentDetail?.smsOption,
          source: machineLabel,
          // source: "KIOSK",
        }
    : {
        email: latestPaymentDetail?.email,
        amount: new Decimal(amount).toString(),
        isTerminal: true,
        paymentMethod: [latestPaymentMethod ? latestPaymentMethod : "card"],
        name: latestPaymentDetail?.name,
        phone: latestPaymentDetail?.phone,
        countryCode: latestPaymentDetail?.countryCode,
        slotId: latestPaymentDetail?.slotId,
        categoryId: latestPaymentDetail?.categoryId,
        mailOption: latestPaymentDetail?.mailOption,

        smsOption: latestPaymentDetail?.smsOption,
        //Newly added
        customFields: latestPaymentDetail?.customFields,
        endDate: latestPaymentDetail?.endDate,
        frequency: latestPaymentDetail?.frequency,
        isLifeTime: latestPaymentDetail?.isLifeTime,
        startDate: latestPaymentDetail?.startDate,
        type: latestPaymentDetail?.type,
        value: latestPaymentDetail?.value || "",
        oneTimeAmount: latestPaymentDetail?.oneTimeAmount,
        monthlyAmount: latestPaymentDetail?.monthlyAmount,
        machineLabel: latestPaymentDetail?.machineLabel,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        source: machineLabel,
        // source: "KIOSK",
      };

  console.log("payload=====", payload);
  // const encryptData = encryptPayload(payload);

  const response = await axios.post(
    // `https://4552-1-6-98-142.ngrok-free.app/api/v1/${apiEndPoints.paymentIntent}`,
    // `http://192.168.3.179:5002/api/v1/${latestIsCampaign
    //   ? apiEndPoints.getCampaignIntent
    //   : apiEndPoints.paymentIntent
    // }`,
    // `https://apiorg.karobari.us:4000/api/v1/${
    //   latestIsCampaign
    //     ? apiEndPoints.getCampaignIntent
    //     : apiEndPoints.paymentIntent
    // }`,
    BaseUrlObj["live"] +
      (latestIsCampaign
        ? apiEndPoints.getCampaignIntent
        : apiEndPoints.paymentIntent),
    // {
    //   email: email,
    //   name: BaseUrlObj["orgName"],
    //   amount: new Decimal(amount).toString(),
    //   isTerminal: true,
    // },

    // { payload: encryptData },
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "edf2thjpwuiba6t304bnwsx94",
      },
    },
  );
  console.log("response?.data======", response?.data?.data);
  // const decryptedData = decryptPayload(response?.data);
  const { paymentIntentId, payment_intent, destinationAccount } =
    response?.data?.data;
  // store.dispatch(
  //   setPaymentDetail({
  //     ...latestPaymentDetail,
  //     destinationAccount: destinationAccount,
  //     // location: location,
  //   })
  // );
  return { paymentIntentId, payment_intent };
};

export const capturePaymentIntent = async (paymentIntentId) => {
  const parameters = {
    payment_intent_id: paymentIntentId,
    destinationAccount: latestPaymentDetail?.destinationAccount,
  };

  try {
    const response = await axios.post(
      // `https://4552-1-6-98-142.ngrok-free.app/api/v1/${apiEndPoints.capturePaymentIntent}`,
      // `http://192.168.3.179:5002/api/v1/${apiEndPoints.capturePaymentIntent}`,
      // `https://apiorg.karobari.us:4000/api/v1/${apiEndPoints.capturePaymentIntent}`,
      BaseUrlObj["live"] + apiEndPoints.capturePaymentIntent,
      parameters,
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "edf2thjpwuiba6t304bnwsx94",
        },
      },
    );
    if (response.status >= 200 && response.status < 300) {
      return true;
    } else {
      return false;
    }
  } catch (e) {
    console.error("Error capturing payment intent:", e);
  }
};
