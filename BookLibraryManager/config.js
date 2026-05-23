// config.js
// Dynamically choose backend host for common development targets.
// - Android emulator: 10.0.2.2
// - iOS simulator / local browser: localhost
// - Physical device: set `PHYSICAL_DEVICE_API_HOST` env or replace below with your machine IP (e.g. http://192.168.1.42:3001)
import { Platform } from "react-native";

const DEFAULT_ANDROID_HOST = "http://10.0.2.2:3001/api";
// Using the machine IP so physical devices on the same network can reach the backend
const DEFAULT_IOS_HOST = "http://10.2.26.96:3001/api";
const PHYSICAL_DEVICE_PLACEHOLDER = "http://10.2.26.96:3001/api";

const baseUrl =
  Platform.OS === "android" ? DEFAULT_ANDROID_HOST : DEFAULT_IOS_HOST;

const CONFIG = {
  BASE_URL: baseUrl,
  // If you're testing on a physical device, replace BASE_URL with `http://<YOUR_IP>:3001/api`
  TOKEN_KEY: "auth_token",
  USER_KEY: "auth_user",
  TIMEOUT: 10000,
};

// Backwards-compatible named exports used by some modules
export const API_URL = CONFIG.BASE_URL;
export const STORAGE_KEYS = { token: CONFIG.TOKEN_KEY, user: CONFIG.USER_KEY };

export default CONFIG;
