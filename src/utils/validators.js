import { ValidationConstants } from "./validationConstants";
import { useTranslation } from "react-i18next";
// import {ValidationConstants} from './validationConstants';

// const {t} = useTranslation();

export const validateEmail = (email) => {
  // let re = /^([a-zA-Z0-9]+)([\_\.\+\-])?([a-zA-Z0-9+_.\-]+)*@([a-zA-Z0-9]+)?([\-])?([a-zA-Z0-9\-]+)+(\.[a-zA-z0-9]{2,})+$/
  let re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,}$/g;
  return re.test(email);
};

export const noSpace = (txt) => {
  let txt2 = removeEmojis(txt);
  let re = txt2?.trim()?.replace(/ /g, "");
  return re;
};

export const alphabetsOnly = (txt) => {
  const sanitizedText = removeEmojis(txt); // Assuming removeEmojis() is a custom function you have
  const alphabetValue = sanitizedText.replace(/[^a-zA-Z]/g, "");
  return alphabetValue;
};

export const alphabetsOnlyWithSpace = (txt) => {
  const sanitizedText = removeEmojis(txt); // Assuming removeEmojis() is a custom function you have
  const trimmedText = sanitizedText.trimStart(); // Removes leading spaces
  const alphabetValue = trimmedText.replace(/[^a-zA-Z\s]/g, ""); // Added \s to allow spaces
  return alphabetValue;
};

export const trimText = (txt) => {
  let txt2 = removeEmojis(txt);
  let re = txt2?.trim()?.replace(/ /g, "");
  return re;
};

export const trimTextWithEmoji = (txt) => {
  let txt2 = removeEmojis(txt);
  let re = txt2?.trimLeft();
  return re;
};

export const removeStartingSpace = (txt) => {
  let re = txt?.trimLeft();
  return re;
};

export const removeSpaceBothSide = (txt) => {
  let re = txt?.trim();
  return re;
};

export const trimText1 = (txt) => {
  let txt2 = removeEmojis(txt);
  let re = txt2?.trim()?.replace(/\D/gi, "")?.replace(/^0+/, "");
  return re;
};

export const removeSpecialCharacterForNum = (txt) => {
  const result = txt.replace(/[^0-9]/g, "");
  return result;
};

export const trimSpace = (txt) => {
  // Remove emojis and ensure only alphabets with spaces are present
  const sanitizedText = removeEmojis(txt);

  // Ensure only single spaces between words and trim leading/trailing spaces
  // const formattedText = sanitizedText?.replace(/\s+/g, ' ').trimLeft();
  const formattedText = sanitizedText?.replace(/\s+/g, "").trimLeft();

  return formattedText;
};
export const trimSpaceOnly = (txt) => {
  // Ensure only single spaces between words and trim leading/trailing spaces
  const formattedText = txt?.replace(/\s+/g, " ").trimLeft();

  return formattedText;
};

//numericText only
export const numericTextOnly = (txt) => {
  const sanitizedText = removeEmojis(txt);
  const numericValue = sanitizedText.replace(/\D/g, "");
  // const numericValue = sanitizedText.replace(/[^\d+]/g, "");

  return numericValue;
};

export const USformat = (input) => {
  // Remove non-numeric characters
  const numericInput = input?.replace(/\D/g, "");

  // Format the phone number as per US format
  const formattedPhone = numericInput?.replace(
    /(\d{3})(\d{3})(\d{4})/,
    "($1) $2-$3"
  );

  return formattedPhone;
};

export const donateCheck = (amount, selectedFrequency) => {
  if (!amount) {
    return ValidationConstants.emptyAmount;
  } else if (!selectedFrequency) {
    return ValidationConstants.emptyFrequency;
  } else {
    return "";
  }
};

export const billingCheck = (
  fullName,
  email,
  phoneNumber,
  amount,
  selectedFrequency,
  selectedPaymentMethod,
  receiptOption
) => {
  if (!fullName) {
    return ValidationConstants.emptyFullName;
  } else if (fullName?.trim()?.length < 3) {
    return ValidationConstants.shortFullName;
  } else if (!email) {
    return ValidationConstants.emptyEmail;
  } else if (!validateEmail(email)) {
    return ValidationConstants.inValidEmail;
  } else if (!phoneNumber) {
    return ValidationConstants.emptyPhone;
  } else if (phoneNumber?.length < 8) {
    return ValidationConstants.shortPhone;
  } else if (!amount) {
    return ValidationConstants.emptyAmount;
  } else if (!selectedFrequency) {
    return ValidationConstants.emptyFrequency;
  } else if (!selectedPaymentMethod) {
    return ValidationConstants.emptyPaymentMethod;
  } else if (receiptOption?.length === 0) {
    return ValidationConstants.emptyReceiptOption;
  } else {
    return "";
  }
};

export const categoryDonationCheck = (
  fullName,
  email,
  phoneNumber,
  amount,
  selectedFrequency,
  selectedPaymentMethod,
  receiptOption,
  categoryDetail,
  selectedRecurringOption,
  isStartToday,
  isLifeTime,
  startDate,
  endDate
) => {
  if (
    categoryDetail?.customFieldRequired &&
    categoryDetail?.customFields?.length > 0
  ) {
    for (let field of categoryDetail.customFields) {
      // TEXT field
      if (
        field.type === "text" &&
        (!field.value || field.value.trim().length === 0)
      ) {
        return `Please ${field.label}`;
      }

      // DROPDOWN field
      if (
        field.type === "dropdown" &&
        (!field.value || field.value.length === 0)
      ) {
        return `Please select ${field.label}`;
      }

      // CHECKBOX field (if you want checkbox to be required)
      // if (field.type === "checkbox" && !field.value) {
      //   return `Please check ${field.label}`;
      // }
    }
  }
  if (!selectedFrequency) {
    return ValidationConstants.emptyFrequency;
  }
  if (selectedFrequency === "Recurring") {
    const recurringObj = categoryDetail?.recurringOption?.find(
      (opt) => opt?.type === selectedRecurringOption
    );
    if (selectedRecurringOption?.length === 0) {
      return ValidationConstants.selectRecurringOption;
    } else if (
      selectedRecurringOption === "monthly" &&
      !recurringObj?.selectedValue?.value
    ) {
      return ValidationConstants.selectMonthyRecurringOption;
    } else if (
      selectedRecurringOption === "weekly" &&
      !recurringObj?.selectedValue?.value
    ) {
      return ValidationConstants.selectWeeklyRecurringOption;
    } else if (!isStartToday && startDate === "") {
      return ValidationConstants.selectStartDateAdvancedOption;
    } else if (!isLifeTime && endDate === "") {
      return ValidationConstants.selectEndDateAdvancedOption;
    }
  }

  if (!fullName) {
    return ValidationConstants.emptyFullName;
  } else if (fullName?.trim()?.length < 3) {
    return ValidationConstants.shortFullName;
  } else if (!email) {
    return ValidationConstants.emptyEmail;
  } else if (!validateEmail(email)) {
    return ValidationConstants.inValidEmail;
  } else if (!phoneNumber) {
    return ValidationConstants.emptyPhone;
  } else if (phoneNumber?.length < 8) {
    return ValidationConstants.shortPhone;
  } else if (!amount) {
    return ValidationConstants.emptyAmount;
  } else if (amount < categoryDetail?.minAmount && categoryDetail?.minAmount) {
    return `${ValidationConstants.minAmount}${categoryDetail?.minAmount}.`;
  } else if (!selectedPaymentMethod) {
    return ValidationConstants.emptyPaymentMethod;
  } else if (receiptOption?.length === 0) {
    return ValidationConstants.emptyReceiptOption;
  } else {
    return "";
  }
};

export const pledgeCheck = (fullName, email, phoneNumber) => {
  if (!fullName) {
    return ValidationConstants.emptyFullName;
  } else if (fullName?.trim()?.length < 3) {
    return ValidationConstants.shortFullName;
  } else if (!email) {
    return ValidationConstants.emptyEmail;
  } else if (!validateEmail(email)) {
    return ValidationConstants.inValidEmail;
  } else if (!phoneNumber) {
    return ValidationConstants.emptyPhone;
  } else if (phoneNumber?.length < 8) {
    return ValidationConstants.shortPhone;
  } else {
    return "";
  }
};

export const submitPledge = (paymentMethod, receiptOption) => {
  if (!paymentMethod) {
    return ValidationConstants.emptyPaymentMethod;
  } else if (receiptOption?.length === 0) {
    return ValidationConstants.emptyReceiptOption;
  } else {
    return "";
  }
};

//PASSWORD VALIDATION CHAECK FUNCTION
export const validatePassword = (password) => {
  // var pw =
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  var pw =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#~^()_+=\/|{}:;"'<>`,@$!%*?&.\[\]\\-])[A-Za-z\d#~^()_+=\/|{}:;"'<>`,@$!%*?&.\[\]\\-]{8,}$/;
  return pw.test(password);
};

export const validatePhone = (phoneNumber) => {
  // const regPhone = /^(?+$)\d{10,}$/;
  const regPhone = /^[0-9]*$/;
  // const regPhone = /^\d{10,}$/
  // const regPhone = \([0-9]{3}\)[0-9]{3}-[0-9]{4}

  return regPhone.test(phoneNumber);
};

export const validateUsername = (username) => {
  const regUsername = /[a-zA-Z0-9._]$/;
  return regUsername.test(username);
};

export const validateName = (name) => {
  const regName = /^[a-zA-Z0-9 ]+$/;
  return regName.test(name);
};

export const loginCheck = (email, password) => {
  if (!email) {
    return ValidationConstants.emptyEmail;
  } else if (!validateEmail(email)) {
    return ValidationConstants.inValidEmail;
  } else if (!password) {
    return ValidationConstants.emptyPassword;
  } else {
    return "";
  }
};
export const profileCheck = (fullName) => {
  if (!fullName) {
    return ValidationConstants.emptyFullName;
  } else if (fullName.length < 3) {
    return ValidationConstants.shortFullName;
  } else {
    return "";
  }
};
export const emailCheck = (email) => {
  if (!email) {
    return ValidationConstants.emptyEmail;
  } else if (!validateEmail(email)) {
    return ValidationConstants.inValidEmail;
  } else {
    return "";
  }
};

export const passwordCheck = (password) => {
  if (!password) {
    return ValidationConstants.emptyPassword;
  } else {
    return "";
  }
};

export const changePasswordCheck = (oldPass, pass, newPass) => {
  let valid1 = validatePassword(pass);
  if (!oldPass) {
    return ValidationConstants.oldPassEmpty;
  } else if (!pass) {
    return ValidationConstants.newPassEmpty;
  } else if (!valid1) {
    return ValidationConstants.inValidNewPassword;
  } else if (!newPass) {
    return ValidationConstants.confirmPassEmpty;
  } else if (pass != newPass) {
    return ValidationConstants.passwordConfirmPasswordNotSame;
  } else {
    let valid = validatePassword(newPass);
    if (valid) return "";
    else {
      return ValidationConstants.inValidNewPassword;
    }
  }
};

export const removeEmojis = (string) => {
  // emoji regex from the emoji-regex library
  const regex =
    /\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|(?:\uD83E\uDDD1\uD83C\uDFFF\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?|\u200D(?:\uD83D\uDC8B\u200D)?)\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69])|\uD83E\uDEF1\uD83C\uDFFF\u200D\uD83E\uDEF2)(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?|\u200D(?:\uD83D\uDC8B\u200D)?)\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69])|\uD83E\uDEF1\uD83C\uDFFE\u200D\uD83E\uDEF2)(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?|\u200D(?:\uD83D\uDC8B\u200D)?)\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69])|\uD83E\uDEF1\uD83C\uDFFD\u200D\uD83E\uDEF2)(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?|\u200D(?:\uD83D\uDC8B\u200D)?)\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69])|\uD83E\uDEF1\uD83C\uDFFC\u200D\uD83E\uDEF2)(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?|\u200D(?:\uD83D\uDC8B\u200D)?)\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69])|\uD83E\uDEF1\uD83C\uDFFB\u200D\uD83E\uDEF2)(?:\uD83C[\uDFFC-\uDFFF])|\uD83D\uDC68(?:\uD83C\uDFFB(?:\u200D(?:\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF]))|\u200D(?:\uD83D\uDC8B\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF])))|\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|[\u2695\u2696\u2708]\uFE0F|[\u2695\u2696\u2708]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))?|(?:\uD83C[\uDFFC-\uDFFF])\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF]))|\u200D(?:\uD83D\uDC8B\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFF])))|\u200D(?:\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?|\u200D(?:\uD83D\uDC8B\u200D)?)\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])\uFE0F|\u200D(?:(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|\uD83D[\uDC66\uDC67])|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF|\uD83C\uDFFE|\uD83C\uDFFD|\uD83C\uDFFC|\u200D[\u2695\u2696\u2708])?|(?:\uD83D\uDC69(?:\uD83C\uDFFB\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|(?:\uD83C[\uDFFC-\uDFFF])\u200D\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])))|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC69(?:\u200D(?:\u2764(?:\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83E\uDDD1(?:\u200D(?:\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F?\u200D\uD83D\uDDE8|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|\uD83D\uDE36\u200D\uD83C\uDF2B|\uD83C\uDFF3\uFE0F?\u200D\u26A7|\uD83D\uDC3B\u200D\u2744|(?:(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD35\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC6F|\uD83E[\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:(?:\uFE0F|\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD35\uDD37-\uDD39\uDD3C-\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD])\u200D[\u2640\u2642]|[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23ED-\u23EF\u23F1\u23F2\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB\u25FC\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692\u2694-\u2697\u2699\u269B\u269C\u26A0\u26A7\u26AA\u26B0\u26B1\u26BD\u26BE\u26C4\u26C8\u26CF\u26D1\u26D3\u26E9\u26F0-\u26F5\u26F7\u26F8\u26FA\u2702\u2708\u2709\u270F\u2712\u2714\u2716\u271D\u2721\u2733\u2734\u2744\u2747\u2763\u27A1\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDD70\uDD71\uDD7E\uDD7F\uDE02\uDE37\uDF21\uDF24-\uDF2C\uDF36\uDF7D\uDF96\uDF97\uDF99-\uDF9B\uDF9E\uDF9F\uDFCD\uDFCE\uDFD4-\uDFDF\uDFF5\uDFF7]|\uD83D[\uDC3F\uDCFD\uDD49\uDD4A\uDD6F\uDD70\uDD73\uDD76-\uDD79\uDD87\uDD8A-\uDD8D\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA\uDECB\uDECD-\uDECF\uDEE0-\uDEE5\uDEE9\uDEF0\uDEF3])\uFE0F|\uD83D\uDC41\uFE0F?\u200D\uD83D\uDDE8|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|\uD83C\uDFF3\uFE0F?\u200D\uD83C\uDF08|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDE36\u200D\uD83C\uDF2B|\uD83C\uDFF3\uFE0F?\u200D\u26A7|\uD83D\uDE35\u200D\uD83D\uDCAB|\uD83D\uDE2E\u200D\uD83D\uDCA8|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83E\uDEF1(?:\uD83C\uDFFF|\uD83C\uDFFE|\uD83C\uDFFD|\uD83C\uDFFC|\uD83C\uDFFB)?|\uD83E\uDDD1(?:\uD83C\uDFFF|\uD83C\uDFFE|\uD83C\uDFFD|\uD83C\uDFFC|\uD83C\uDFFB)?|\uD83D\uDC69(?:\uD83C\uDFFF|\uD83C\uDFFE|\uD83C\uDFFD|\uD83C\uDFFC|\uD83C\uDFFB)?|\uD83D\uDC3B\u200D\u2744|(?:(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD35\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC6F|\uD83E[\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:(?:\uFE0F|\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83D\uDC08\u200D\u2B1B|\u2764(?:\uFE0F\u200D(?:\uD83D\uDD25|\uD83E\uDE79)|\u200D(?:\uD83D\uDD25|\uD83E\uDE79))|\uD83D\uDC41\uFE0F?|\uD83C\uDFF3\uFE0F?|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD35\uDD37-\uDD39\uDD3C-\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD])\u200D[\u2640\u2642]|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|[#\*0-9]\uFE0F?\u20E3|\uD83E\uDD3C(?:\uD83C[\uDFFB-\uDFFF])|\u2764\uFE0F?|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD35\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uFE0F|\uD83C[\uDFFB-\uDFFF])?|\uD83C\uDFF4|(?:[\u270A\u270B]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDC8F\uDC91\uDCAA\uDD7A\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0C\uDD0F\uDD18-\uDD1F\uDD30-\uDD34\uDD36\uDD77\uDDB5\uDDB6\uDDBB\uDDD2\uDDD3\uDDD5\uDEC3-\uDEC5\uDEF0\uDEF2-\uDEF6])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270C\u270D]|\uD83D[\uDD74\uDD90])(?:\uFE0F|\uD83C[\uDFFB-\uDFFF])|[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC08\uDC15\uDC3B\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDC8F\uDC91\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE2E\uDE35\uDE36\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0C\uDD0F\uDD18-\uDD1F\uDD30-\uDD34\uDD36\uDD3C\uDD77\uDDB5\uDDB6\uDDBB\uDDD2\uDDD3\uDDD5\uDEC3-\uDEC5\uDEF0\uDEF2-\uDEF6]|\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD35\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD]|\uD83D\uDC6F|\uD83E[\uDDDE\uDDDF]|[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23ED-\u23EF\u23F1\u23F2\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB\u25FC\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692\u2694-\u2697\u2699\u269B\u269C\u26A0\u26A7\u26AA\u26B0\u26B1\u26BD\u26BE\u26C4\u26C8\u26CF\u26D1\u26D3\u26E9\u26F0-\u26F5\u26F7\u26F8\u26FA\u2702\u2708\u2709\u270F\u2712\u2714\u2716\u271D\u2721\u2733\u2734\u2744\u2747\u2763\u27A1\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDD70\uDD71\uDD7E\uDD7F\uDE02\uDE37\uDF21\uDF24-\uDF2C\uDF36\uDF7D\uDF96\uDF97\uDF99-\uDF9B\uDF9E\uDF9F\uDFCD\uDFCE\uDFD4-\uDFDF\uDFF5\uDFF7]|\uD83D[\uDC3F\uDCFD\uDD49\uDD4A\uDD6F\uDD70\uDD73\uDD76-\uDD79\uDD87\uDD8A-\uDD8D\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA\uDECB\uDECD-\uDECF\uDEE0-\uDEE5\uDEE9\uDEF0\uDEF3]|[\u23E9-\u23EC\u23F0\u23F3\u25FD\u2693\u26A1\u26AB\u26C5\u26CE\u26D4\u26EA\u26FD\u2705\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B50]|\uD83C[\uDCCF\uDD8E\uDD91-\uDD9A\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF84\uDF86-\uDF93\uDFA0-\uDFC1\uDFC5\uDFC6\uDFC8\uDFC9\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC07\uDC09-\uDC14\uDC16-\uDC3A\uDC3C-\uDC3E\uDC40\uDC44\uDC45\uDC51-\uDC65\uDC6A\uDC79-\uDC7B\uDC7D-\uDC80\uDC84\uDC88-\uDC8E\uDC90\uDC92-\uDCA9\uDCAB-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDDA4\uDDFB-\uDE2D\uDE2F-\uDE34\uDE37-\uDE44\uDE48-\uDE4A\uDE80-\uDEA2\uDEA4-\uDEB3\uDEB7-\uDEBF\uDEC1-\uDEC5\uDED0-\uDED2\uDED5-\uDED7\uDEDD-\uDEDF\uDEEB\uDEEC\uDEF4-\uDEFC\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDD0D\uDD0E\uDD10-\uDD17\uDD20-\uDD25\uDD27-\uDD2F\uDD3A\uDD3F-\uDD45\uDD47-\uDD76\uDD78-\uDDB4\uDDB7\uDDBA\uDDBC-\uDDCC\uDDD0\uDDE0-\uDDFF\uDE70-\uDE74\uDE78-\uDE7C\uDE80-\uDE86\uDE90-\uDEAC\uDEB0-\uDEBA\uDEC0-\uDEC2\uDED0-\uDED9\uDEE0-\uDEE7]/g;
  return string?.replace(regex, "");
};

function hasEmoji(text) {
  const emojiPattern =
    /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1F191}-\u{1F251}\u{1F004}\u{1F0CF}\u{1F170}-\u{1F171}\u{1F17E}-\u{1F17F}\u{1F18E}\u{3030}\u{2B50}\u{2B55}\u{2E80}-\u{2E99}\u{2E9B}-\u{2EF3}\u{2F00}-\u{2FD5}\u{2FF0}-\u{2FFB}\u{3001}-\u{303E}\u{3041}-\u{3096}\u{3099}-\u{30FF}\u{3105}-\u{312D}\u{3131}-\u{318E}\u{3190}-\u{31BA}\u{31C0}-\u{31E3}\u{31F0}-\u{321E}\u{3220}-\u{3247}\u{3250}-\u{32FE}\u{3300}-\u{4DBF}\u{4E00}-\u{9FFC}\u{A000}-\u{A48C}\u{A490}-\u{A4C6}\u{A960}-\u{A97C}\u{AC00}-\u{D7A3}\u{F900}-\u{FAFF}\u{FE10}-\u{FE19}\u{FE30}-\u{FE52}\u{FE54}-\u{FE66}\u{FE68}-\u{FE6B}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}\u{1F000}-\u{1F6FF}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{E000}-\u{F8FF}\u{10A00}-\u{10A3F}\u{10B00}-\u{10B3F}\u{10C00}-\u{10C4F}\u{10E60}-\u{10E7F}\u{11000}-\u{1107F}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F910}-\u{1F96B}\u{1F980}-\u{1F9E0}\u{200D}]{1,2}/gu;
  return emojiPattern.test(text);
}

const removeProfinityWord = (text) => {
  const profanityRegex =
    /\b(anal|anus|arse|ass|ballsack|bastard|bitch|biatch|bloody|blowjob|blow job|bollock|bollok|boner|boob|boobs|bigboobs|bbc|bbw|bugger|bum|butt|buttplug|clitoris|cock|coon|crap|cunt|damn|dick|dildo|dyke|fag|feck|fellate|fellatio|felching|fuck|fudgepacker|fudge packer|flange|Goddamn|God damn|hell|homo|jerk|jizz|knobend|knob end|labia|lmao|lmfao|muff|nigger|nigga|omg|penis|piss|poop|prick|pube|pussy|queer|scrotum|sex|shit|slut|smegma|spunk|tit|tosser|turd|twat|vagina|wank|whore|wtf|bukkake|chink|dago|douche|fanny|gash|gook|jap|kike|kunt|mick|paki|pissflaps|spic|spook|wetback|wop|bimbo|boonga|coonass|cuntstruck|gook|homo|kafir|lesbo|mammy|moolie|nappy|pickaninny|redskin|tranny|zipperhead|abuse|arsehole|asshole|bitching|bollocks|breasts|cocksucker|craphead|dickhead|dicksucker|dipshit|dumbass|dumbfuck|fatass|frigger|jackass|jackoff|jerkoff|motherfucker|motherfucking|numbnuts|nutcase|nutsack|peckerhead|peckerwood|prickhead|pussyfucker|shitbag|shitface|shithead|shithole|shitsucker|shittiest|shitty|skeet|skullfuck|skank|sonofabitch|spunkface|testicle|titfuck|titsucker|twatlips|twatsucker|vulva|wanker|whitey|a-hole|biotch|blow-me|bollocks|bullshit|buttfuck|buttfucker|cunnilingus|cuntface|cunting|dickhead|dickish|dickwad|dickweed|dildohead|dipfuck|douchebag|douchefuck|dumbfuck|dumbshit|fatfuck|fatfucker|fuckbrain|fuckface|fuckhead|fuckhole|fucknuts|fuckoff|fucks|fucky|fudgepacker|goddamnit|goddamned|goddamn|goddamnson|goddamnsonofabitch|jackass|jerking|jerkweed|knobhead|mothafucka|mothafuckin|mothafuckka|muthafucka|muthafuckin|muthafuckka|nutsack|pecker|penissucker|prickface|pusshead|pussysucker|shitbrained|shitbreath|shitcanned|shitdick|shitface|shitforbrains|shitfuck|shitfucked|shitfucker|shithead|shithole|shitspoon|shittyass|skeet|slutbag|slutface|slutsucker|snatch|spunkbucket|titfucker|twatface|twathead|twatlips|twatty|vulvafucker|wank|wankface|wankhead|wankjob|wankoff|wankstain|wanker|wankered|wanking|whitetrash|wog|zipperhead|assface|assfucker|asswipe|bastardize|bastardized|beaver|beavertail|beeotch|belch|bimbo|birdbrain|bitchass|bitcher|bitchy|blowhard|blowhole|bollocking|bollok|boned|boobies|booger|boorish|boozing|booty|buggered|buggering|bumhole|bunghole|bush|buttfucker|butthead|butthole|buttlicker|buttock|cameltoe|carpetmuncher|chickenshit|choke|clit|clitlicker|clusterfuck|cockblock|cocked|cocks|cocksman|cocksmen|cocktease|cocksucking|cojones|coon|cooter|cornhole|coven|covert|crabs|crapola|crapped|crapper|crappy|crotch|cruddier|cruddiest|cruddy|crud|cumming|cumshot|cum|cunnilingus|cussed|dammit|damnable|damnation|damning|darky|deepthroat|deflower|deflowering|defunct|degrading|denigrate|dicklicker|dickwad|dickweed|diddle|diddling|dildo|dingle|dip|dirtiest|dirtier|dirty|doggie|doggy|doodoo|doofus|dork|douching|drunker|drunkest|drunken|dumass|dumbbells|dumbfounded|dump|dumber|dumbest|dummy|dummied|dummies|dummkopf|dupe|erection|excrement|excretory|excretory|exposing|facefucker|fagged|fagging|faggoty|faggy|fagots|fags|fanny|fart|farted|farther|farthest|farthing|farts|farting|fat|fatfuck|fatso|fatty|fecal|feces|felcher|feltching|felt|ferret|fetid|fetish|fetishist|fetishes|fetlocks|fetters|fiasco|fiddle|fidgeting|figleaf|finnagling|fissure|fisting|flaccid|flagellate|flagellating|flapper|flatulance|flattest|fleshpot|fleshpots|flirt|flitch|floozy|flopper|floppy|flopping|flunking|fluster|flustering|foetid|footsy|fornicate|fornicated|fornicating|fornicates|fornication|foulest|fouler|foulmouthed|freakish|freaky|freakiest|freaker|freaks|frotting|fubar|fugly|fuming|fungoid|fungous|fungal|fungus|furburger|furs|furshlugginer|fussing|fuzziest|fuzzier|fuzzy|gagging|gallop|gangbang|gangbanger|gangbanged|gangbanging|gangrel|garbage|gargoyle|gash|gassy|gawk|gazongas|gelatinous|genital|genitalia|genitals|ghoul|gibberish|girdle|glit|glued|gluttonous|gobbler|gonads|gonorrhea|gooch|googly|goon|gory|gossip|gossiping|groan|groaning|grody|groin|grouch|grubby|grump|grumpy|guano|gutless|gutted|gynecologist|hack|haggard|halfwit|handjob|harlot|harlots|harridan|harsh|harshest|hatefully|hater|hatefuller|hatefullest|haywire|heave|heinie|hentai|herpes|hermaphrodite|herpes|hijinks|hindquarters|hiney|hiss|hitman|hoarder|hoarding|hogs|homoerotic|honky|hoochie|hooked|hooker|hookers|hooligan|horny|horsing|hostile|hotflash|hottest|huffing|humper|humping|hurl|hustler|hussy|hustler|hypocrite|icky|idiocy|idiotic|idiotically|idiotically|idiots|ignoble|ignore|ignoring|imbecile|immoral|impaired|imperfect|impotence|impotent|impotent|impression|inadequate|incensed|incest|incestuous|inciting|incompetence|incompetent|indecent|indignity|infect|infected|infection|infect|anal|anus|arse|ass|ballsack|bastard|bitch|biatch|bloody|blowjob|blow job|bollock|bollok|boner|boob|bugger|bum|butt|buttplug|clitoris|cock|coon|crap|cunt|damn|dick|dildo|dyke|fag|feck|fellate|fellatio|felching|fuck|fudgepacker|fudge packer|flange|Goddamn|God damn|hell|homo|jerk|jizz|knobend|knob end|labia|lmao|lmfao|muff|nigger|nigga|omg|penis|piss|poop|prick|pube|pussy|queer|scrotum|sex|shit|slut|smegma|spunk|tit|tosser|turd|twat|vagina|wank|whore|wtf|bukkake|chink|dago|douche|fanny|gash|gook|jap|kike|kunt|mick|paki|pissflaps|spic|spook|wetback|wop|bimbo|boonga|coonass|cuntstruck|gook|homo|kafir|lesbo|mammy|moolie|nappy|pickaninny|redskin|tranny|zipperhead|abuse|arsehole|asshole|bitching|bollocks|breasts|cocksucker|craphead|dickhead|dicksucker|dipshit|dumbass|dumbfuck|fatass|frigger|jackass|jackoff|jerkoff|motherfucker|motherfucking|numbnuts|nutcase|nutsack|peckerhead|peckerwood|prickhead|pussyfucker|shitbag|shitface|shithead|shithole|shitsucker|shittiest|shitty|skeet|skullfuck|skank|sonofabitch|spunkface|testicle|titfuck|titsucker|twatlips|twatsucker|vulva|wanker|whitey|a-hole|biotch|blow-me|bollocks|bullshit|buttfuck|buttfucker|cunnilingus|cuntface|cunting|dickhead|dickish|dickwad|dickweed|dildohead|dipfuck|douchebag|douchefuck|dumbfuck|dumbshit|fatfuck|fatfucker|fuckbrain|fuckface|fuckhead|fuckhole|fucknuts|fuckoff|fucks|fucky|fudgepacker|goddamnit|goddamned|goddamn|goddamnson|goddamnsonofabitch|jackass|jerking|jerkweed|knobhead|mothafucka|mothafuckin|mothafuckka|muthafucka|muthafuckin|muthafuckka|nutsack|pecker|penissucker|prickface|pusshead|pussysucker|shitbrained|shitbreath|shitcanned|shitdick|shitface|shitforbrains|shitfuck|shitfucked|shitfucker|shithead|shithole|shitspoon|shittyass|skeet|slutbag|slutface|slutsucker|snatch|spunkbucket|titfucker|titty|twatface|twathead|twatlips|twatty|vulvafucker|wank|wankface|wankhead|wankjob|wankoff|wankstain|wanker|wankered|wanking|whitetrash|wog|zipperhead)\b/i;
  return profanityRegex.test(text);
};

export const newsLetterCheck = (
  fName,
  lName,
  email,
  phoneNumber,
  streetAddress
) => {
  if (!fName) {
    return ValidationConstants.emptyFName;
  } else if (fName.length < 3) {
    return ValidationConstants.shortFName;
  } else if (!lName) {
    return ValidationConstants.emptyLName;
  } else if (lName.length < 3) {
    return ValidationConstants.shortLName;
  } else if (!email) {
    return ValidationConstants.emptyEmail;
  } else if (!validateEmail(email)) {
    return ValidationConstants.inValidEmail;
  } else if (phoneNumber && phoneNumber.length < 8) {
    return ValidationConstants.inValidPhone;
  } else if (!streetAddress) {
    return ValidationConstants.emptyStreetAddress;
  } else if (streetAddress.length < 3) {
    return ValidationConstants.shortStreetAddress;
  } else {
    return "";
  }
};
