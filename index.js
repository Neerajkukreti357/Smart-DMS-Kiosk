/**
 * @format
 */

import { AppRegistry, Text, TextInput } from "react-native";
import store, { persistor } from "./src/redux/store";

import App from "./App";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { name as appName } from "./app.json";
import { StripeTerminalProvider } from "@stripe/stripe-terminal-react-native";
import { fetchConnectionToken } from "./src/helpers/stripeFunctions";

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};

TextInput.defaultProps.allowFontScaling = false;

const MainApp = () => {
  return (
    <StripeTerminalProvider
      ogLevel="verbose"
      tokenProvider={fetchConnectionToken}
    >
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <App />
        </PersistGate>
      </Provider>
    </StripeTerminalProvider>
  );
};
AppRegistry.registerComponent(appName, () => MainApp);
