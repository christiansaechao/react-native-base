import { expo_db } from "@/db/client";
export function enableDrizzleStudio() {
  if (!__DEV__) return;

  try {
    // Dynamic require so it's never needed in production builds
    const mod = require("expo-drizzle-studio-plugin");
    mod.useDrizzleStudio?.(expo_db);
  } catch {
    console.log("Nothing, is happening is here");
  }
}
