import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { colors } from "../../themes/colors";
import Header from "../../components/header";
import Spacer from "../../components/spacer";
import { height } from "../../themes/spacing";
import fontSizes from "../../themes/fontSizes";
import { fontFamily } from "../../assets/fontFamily";
import { useSelector } from "react-redux";
import { appImages } from "../../themes/appImages";

export const NewScreen = () => {
  const [adhanStarted, setAdhanStarted] = useState(false);
  const { primaryColor } = useSelector((state) => state.persist);
  const data = [
    { id: 1, name: "Fajr", startTime: "05:30 AM", endTime: "06:15 AM" },
    { id: 2, name: "Dhuhr", startTime: "12:15 PM", endTime: "01:00 PM" },
    { id: 3, name: "Asr", startTime: "03:25 PM", endTime: "04:00 PM" },
    { id: 4, name: "Maghrib", startTime: "06:45 PM", endTime: "07:30 PM" },
    { id: 5, name: "Isha", startTime: "08:00 PM", endTime: "08:45 PM" },
  ];

  const [currentTime, setCurrentTime] = useState("");
  const [timeRemaining, setTimeRemaining] = useState("");
  const upcomingPrayer = data[3];
  const parseTime = (timeStr) => {
    const now = new Date();
    const [time, modifier] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (modifier === "PM" && hours < 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    const date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hours,
      minutes,
      0
    );
    return date;
  };
  const formatDuration = (durationMs) => {
    if (durationMs < 0) return "00:00:00";

    let totalSeconds = Math.floor(durationMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    totalSeconds %= 3600;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return [
      hours.toString().padStart(2, "0"),
      minutes.toString().padStart(2, "0"),
      seconds.toString().padStart(2, "0"),
    ].join(":");
  };
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();

      // Update current time string
      const formattedCurrentTime = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTime(formattedCurrentTime);

      // Calculate countdown to next prayer start time
      const nextPrayerDate = parseTime(upcomingPrayer.startTime);
      let diff = nextPrayerDate.getTime() - now.getTime();

      // If next prayer time already passed today, show 0 or handle accordingly
      if (diff < 0) diff = 0;

      setTimeRemaining(formatDuration(diff));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <TouchableOpacity
            style={[
              styles.statusContainer,
              { backgroundColor: adhanStarted ? "green" : "red" },
            ]}
            activeOpacity={0.8}
            onPress={() => setAdhanStarted(!adhanStarted)}
          >
            <Text style={styles.itemTextLabel}>
              {adhanStarted
                ? "ADHAN HAS BEEN CALLED"
                : "ADHAN HAS NOT BEEN CALLED"}
            </Text>
          </TouchableOpacity>

          <View
            style={[styles.sideContainer, { backgroundColor: primaryColor }]}
          >
            <View style={styles.centerAlign}>
              <Image
                source={appImages.appLogo}
                style={styles.imageStyle}
                tintColor={colors.white}
              />
              <Spacer height={height * 0.01} />
              <Text style={styles.itemSubText}>Current Time</Text>
              <Text style={styles.timeText}>{currentTime}</Text>
              <Spacer height={height * 0.01} />
              <Text style={styles.itemSubText}>Next Prayer</Text>
              <Text style={styles.prayerText}>
                {upcomingPrayer.name} - {upcomingPrayer.startTime}
              </Text>
              <Text style={styles.countdownText}>
                Starts in: {timeRemaining}
              </Text>
            </View>
          </View>
        </View>

        <Spacer height={height * 0.01} />

        <FlatList
          data={data}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <Spacer width={height * 0.01} />}
          renderItem={({ item }) => (
            <View
              style={[
                styles.prayerContainer,
                { backgroundColor: primaryColor },
              ]}
            >
              <Text style={styles.prayerText}>{item.name}</Text>
              <Spacer width={height * 0.01} />
              <Text style={styles.itemSubText}>{item.startTime}</Text>
              <Text style={styles.itemSubText}>{item.endTime}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgColor,
  },
  body: {
    padding: height * 0.005,
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: height * 0.01,
  },
  statusContainer: {
    flex: 1,
    height: height * 0.3,
    borderRadius: height * 0.02,
    justifyContent: "center",
    alignItems: "center",
  },
  sideContainer: {
    flex: 0.45,
    height: height * 0.3,
    borderRadius: height * 0.02,
    justifyContent: "center",
    alignItems: "center",
  },
  centerAlign: {
    alignItems: "center",
  },
  itemTextLabel: {
    fontFamily: fontFamily.bold,
    color: colors.white,
    fontSize: fontSizes.f18,
    textAlign: "center",
  },
  itemText: {
    fontFamily: fontFamily.bold,
    color: colors.white,
    fontSize: fontSizes.f18,
  },
  itemSubText: {
    fontFamily: fontFamily.bold,
    color: colors.white,
    fontSize: fontSizes.f12,
  },
  timeText: {
    fontSize: fontSizes.f22,
    fontFamily: fontFamily.bold,
    color: colors.white,
  },
  prayerText: {
    fontSize: fontSizes.f16,
    fontFamily: fontFamily.medium,
    color: colors.white,
  },
  countdownText: {
    fontSize: fontSizes.f14,
    fontFamily: fontFamily.medium,
    color: colors.white,
    marginTop: 4,
  },
  prayerContainer: {
    width: height * 0.19,
    height: height * 0.18,
    borderRadius: height * 0.02,
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    height: height * 0.05,
    width: height * 0.05,
  },
});
