import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  profileData: undefined,
  primaryColor: "#3F234B",
  kiosk: null,
  donationCategory: [],
  kioskKey: false,
  kioskCategory: [],
  fundRaisingList: [],
};

const persistedSlice = createSlice({
  name: "persist",
  initialState,
  reducers: {
    setToken: (state, action) => {
      return {
        ...state,
        token: action?.payload,
      };
    },
    setProfile: (state, action) => {
      return {
        ...state,
        profileData: action?.payload,
      };
    },
    setTheme: (state, action) => {
      return {
        ...state,
        primaryColor: action?.payload,
      };
    },
    setKioskInfo: (state, action) => {
      return {
        ...state,
        kiosk: action?.payload,
      };
    },
    setKioskCategory: (state, action) => {
      state.kioskCategory = action?.payload;
    },
    setFundRaisingList: (state, action) => {
      state.fundRaisingList = action?.payload;
    },
    setKioskKey: (state, action) => {
      state.kioskKey = action?.payload;
    },
    setDonationCategory: (state, action) => {
      return {
        ...state,
        donationCategory: action?.payload,
      };
    },
  },

  resetPersistStore: () => {
    return initialState;
  },
});

export const {
  setToken,
  resetPersistStore,
  setProfile,
  setTheme,
  setKioskInfo,
  setDonationCategory,
  setKioskKey,
  setKioskCategory,
  setFundRaisingList,
} = persistedSlice.actions;
export default persistedSlice.reducer;
