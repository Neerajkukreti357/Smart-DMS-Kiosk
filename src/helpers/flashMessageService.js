// FlashMessageService.js
import FlashMessage from "react-native-flash-message";
import React, { createRef } from "react";

export const flashMessageRef = createRef();

export const showFlashMessage = ({
  message,
  description,
  type = "default",
}) => {
  if (flashMessageRef.current) {
    flashMessageRef.current.showMessage({
      message,
      description,
      type,
      icon: type,
      duration: 3000,
    });
  }
};

// Export the FlashMessage component to include in App.js
export const GlobalFlashMessage = () => (
  <FlashMessage
    ref={flashMessageRef}
    position="top"
    floating={true}
    autoHide={true}
    style={{ zIndex: 9999999, elevation: 9999999 }}
  />
);
