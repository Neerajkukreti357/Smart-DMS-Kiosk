import store from "../redux/store";

const token = store.getState().persist?.token;

export const colors = {
  primaryColor: "#3F234B",
  secondaryColor: "#33354C",
  bgColor: "#F7F8FA",
  white: "#FFFFFF",
  progressColor: "#A5E316",
  grey: "#cccccc",
  black: "#000000",
  lighBlack: "#808080",
  red: "#FF0000",
};
