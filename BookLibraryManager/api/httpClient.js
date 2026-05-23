import axios from "axios";
import * as SecureStore from "expo-secure-store";

import { API_URL, STORAGE_KEYS } from "../config";

export function createApiClient() {
  const client = axios.create({
    baseURL: API_URL,
    timeout: 15000,
  });

  client.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync(STORAGE_KEYS.token);

    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    return config;
  });

  return client;
}
