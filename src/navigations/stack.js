import AllDonationCategories from "../screens/allDonationCategories";
import FundRaiseDetail from "../screens/fundRaiseDetail";
import MakeDonations from "../screens/makeDonations";
import { NavigationContainer } from "@react-navigation/native";
import { NewScreen } from "../screens/newScreen";
import NewsLetter from "../screens/newsLetter";
import React from "react";
import SlotWithDates from "../screens/slotwithDates";
import Theme1 from "../screens/Theme1";
import Theme2 from "../screens/Theme2";
import Theme3 from "../screens/Theme3";
import Theme4 from "../screens/Theme4";
import Theme5 from "../screens/Theme5";
import Theme6 from "../screens/Theme6";
import Theme7 from "../screens/Theme7";
import Theme8 from "../screens/Theme8";
import Theme9 from "../screens/Theme9";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Config as envConfig } from "react-native-config";
import { navigationRef } from "./navigationServices";
import { routesConstants } from "./routeConstants";
import { useSelector } from "react-redux";

const Stack = createNativeStackNavigator();
const commonScreenOptions = {
  headerShown: false,
  animation: "slide_from_bottom",
  orientation: "landscape",
};

export const MainStack = () => {
  // const dispatch = useDispatch();
  // const [getKioskInfo] = useGetKioskInfoMutation();
  const { token, kiosk } = useSelector((state) => state?.persist);
  // console.log("kiosk", kiosk?.kioskApplyTemplate);
  // useEffect(() => {
  //   managerApiCall(getKioskInfo, orgName, (res) => {
  //     console.log("RESPONSE======", JSON?.stringify(res));

  //     dispatch(setTheme(res?.data?.kiosk?.kioskTheme));
  //     dispatch(setKioskInfo(res?.data?.kiosk));
  //     dispatch(setKioskKey(res?.data?.isLive));
  //     // dispatch(setMainLoad(true));
  //   });
  // }, []);
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={kiosk?.kioskScreen?.theme}
        // initialRouteName={routesConstants.newScreen}
        screenOptions={commonScreenOptions}
      >
        <Stack.Screen name={routesConstants.theme1} component={Theme1} />
        <Stack.Screen name={routesConstants.theme2} component={Theme2} />
        <Stack.Screen name={routesConstants.theme3} component={Theme3} />
        <Stack.Screen name={routesConstants.theme5} component={Theme5} />
        <Stack.Screen name={routesConstants.theme6} component={Theme6} />
        <Stack.Screen name={routesConstants.theme7} component={Theme7} />
        <Stack.Screen name={routesConstants.theme8} component={Theme8} />
        <Stack.Screen name={routesConstants.theme9} component={Theme4} />
        <Stack.Screen name={routesConstants.theme10} component={Theme9} />
        <Stack.Screen
          name={routesConstants.makeDonations}
          component={MakeDonations}
        />
        <Stack.Screen name={routesConstants.newScreen} component={NewScreen} />
        <Stack.Screen
          name={routesConstants.newsLetter}
          component={NewsLetter}
        />
        <Stack.Screen
          name={routesConstants.slotwithDates}
          component={SlotWithDates}
        />
        <Stack.Screen
          name={routesConstants.fundRaiseDetail}
          component={FundRaiseDetail}
        />
        <Stack.Screen
          name={routesConstants.allDonationCategories}
          component={AllDonationCategories}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
