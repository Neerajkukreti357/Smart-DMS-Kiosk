import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  isLoggedIn: false,
  currentLocation: null,
  activeTab: null,
  isApiLoading: false,
  paymentAmount: null,
  paymentDetail: null,
  paymentModal: false,
  type: null,
  isCard: false,
  mainLoad: false,
  paymentMethod: null,
  isCampaign: false,
  hasFundRaisings: true,
  hasEventTickets: true,
  hasQuickDonations: true,
  hasDonationCategories: true,
  hasAnnouncements: true,
  receiptModalVisible: false,
  lastDestinationAccount: null,
  disableOuterPress: false,
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    loadingOn: (state) => {
      state.isLoading = true;
    },
    loadingOff: (state) => {
      state.isLoading = false;
    },
    setPaymentModal: (state, action) => {
      state.paymentModal = action?.payload;
    },
    setIsCampaign: (state, action) => {
      state.isCampaign = action?.payload;
    },
    apiLoadingOn: (state) => {
      state.isApiLoading = true;
    },
    apiLoadingOff: (state) => {
      state.isApiLoading = false;
    },
    setPaymentAamount: (state, action) => {
      state.paymentAmount = action?.payload;
    },
    setPaymentDetail: (state, action) => {
      state.paymentDetail = action?.payload;
    },

    setType: (state, action) => {
      state.type = action?.payload;
    },
    setIsCard: (state, action) => {
      state.isCard = action?.payload;
    },
    setMainLoad: (state, action) => {
      state.mainLoad = action?.payload;
    },

    setSlicePaymentMethod: (state, action) => {
      state.paymentMethod = action?.payload;
    },
    setHasFundRaisings: (state, action) => {
      return {
        ...state,
        hasFundRaisings: action?.payload,
      };
    },
    setHasEventTickets: (state, action) => {
      return {
        ...state,
        hasEventTickets: action?.payload,
      };
    },
    setHasQuickDonations: (state, action) => {
      return {
        ...state,
        hasQuickDonations: action?.payload,
      };
    },
    setHasDonationCategories: (state, action) => {
      return {
        ...state,
        hasDonationCategories: action?.payload,
      };
    },
    setHasAnnoucements: (state, action) => {
      return {
        ...state,
        hasAnnouncements: action?.payload,
      };
    },
    setReceiptModalVisible: (state, action) => {
      return {
        ...state,
        receiptModalVisible: action?.payload,
      };
    },
    setLastDestinationAccount: (state, action) => {
      return {
        ...state,
        lastDestinationAccount: action?.payload,
      };
    },
    setDisableOuterPress: (state, action) => {
      return {
        ...state,
        disableOuterPress: action?.payload,
      };
    },
    resetGlobalStore: () => {
      return initialState;
    },
  },
});

export const {
  loadingOn,
  loadingOff,
  apiLoadingOn,
  apiLoadingOff,
  resetGlobalStore,
  setPaymentAamount,
  setPaymentDetail,
  setPaymentModal,
  setType,
  setIsCard,
  setMainLoad,
  setSlicePaymentMethod,
  setIsCampaign,
  setHasEventTickets,
  setHasFundRaisings,
  setHasQuickDonations,
  setHasDonationCategories,
  setHasAnnoucements,
  setReceiptModalVisible,
  setConnectionToken,
  setLastDestinationAccount,
  setDisableOuterPress,
} = globalSlice.actions;

export default globalSlice.reducer;
