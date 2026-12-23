// Need to use the React-specific entry point to import createApi
import { emptySplitApi, header1 } from ".";

import { Method } from "./apiMethod";
import { apiEndPoints } from "./apiEndPoint";

export const authApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategory: Method.GET_ID(builder, apiEndPoints.getCategory, header1),
    getAnnouncements: Method.GET_LIST(
      builder,
      apiEndPoints.getAnnouncements,
      header1
    ),
    getCategoryDetail: Method.GET_ID(
      builder,
      apiEndPoints.categoryDetail,
      header1
    ),
    getKioskInfo: Method.POST_INFO(builder, apiEndPoints.getKioskInfo, header1),
    createPaymentIntent: Method.POST(
      builder,
      apiEndPoints.paymentIntent,
      header1
    ),
    paymentSuccess: Method.POST(builder, apiEndPoints.paymentSuccess, header1),
    campaignList: Method.POST(builder, apiEndPoints.campaignList, header1),
    campaignDetail: Method.GET_ID(
      builder,
      apiEndPoints.campaignDetail,
      header1
    ),
    createCampaignIntent: Method.POST(
      builder,
      apiEndPoints.getCampaignIntent,
      header1
    ),
    userCampaignDetail: Method.POST(
      builder,
      apiEndPoints.userCampaignDetail,
      header1
    ),
  }),
});

export const {
  useGetCategoryMutation,
  useGetAnnouncementsMutation,
  useGetCategoryDetailMutation,
  useGetKioskInfoMutation,
  useCreatePaymentIntentMutation,
  usePaymentSuccessMutation,
  useCampaignListMutation,
  useCampaignDetailMutation,
  useCreateCampaignIntentMutation,
  useUserCampaignDetailMutation,
} = authApi;
