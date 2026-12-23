import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { Config as envConfig } from "react-native-config";
import store from "../store";

const BaseUrlObj = {
  ["live"]: envConfig.API_BASE_URL_LIVE,
};

// initialize an empty api service that we'll inject endpoints into later as needed
export const emptySplitApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrlObj["live"],
    // baseUrl: "http://192.168.3.225:5003/api/v1/",
    // baseUrl: "https://4552-1-6-98-142.ngrok-free.app/api/v1/",
    // baseUrl: "https://apiorg.karobari.us:4000/api/v1/", // live
    credentials: "include",
    prepareHeaders: async (headers, { getState }) => {
      // console.log("BASE: ", BaseUrlObj["ngrok"]);

      const token = store.getState().persist?.token;

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      headers.set("x-api-key", "edf2thjpwuiba6t304bnwsx94");
      return headers;
    },
  }),
  endpoints: (builder) => ({}),
});

export const header1 = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

export const header2 = {
  Accept: "application/json",
  "Content-Type": "multipart/form-data",
};
