import AsyncStorage from '@react-native-async-storage/async-storage';
import { DataManagersKeys } from './dataManagersKeys';

export const DataManager = {
  async setAccessToken(token) {
    return await AsyncStorage.setItem(DataManagersKeys.access_token, token);
  },
  async getAccessToken() {
    const token = await AsyncStorage.getItem(DataManagersKeys.access_token);
    return token;
  },
  async clearDataManager() {
    await AsyncStorage.clear();
  },
};
