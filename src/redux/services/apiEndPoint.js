export const apiEndPoints = {
  getCategory: "admin/get-category-list",
  getAnnouncements: "admin/global-announcement-list",
  categoryDetail: "admin/view-category-detail",
  getKioskInfo: "kiosk/get-kiosk-info",
  paymentIntent: "user/create-payment-intent",
  campaignList: "admin/get-campaigns-list",
  campaignDetail: "admin/view-campaign-detail",
  userCampaignDetail: "user/get-campaign-detail",
  getCampaignIntent: "user/donate-campaign",

  // stripe
  paymentSuccess: "stripe/payment-success",
  capturePaymentIntent: "stripe/capture_payment_intent",
  connectionToken: "stripe/connection-token",
};
