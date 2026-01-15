export function enableDrizzleStudio() {
  if (!__DEV__) return;

  try {
    // Dynamic require so it's never needed in production builds
    const mod = require("expo-drizzle-studio-plugin");
    mod.useDrizzleStudio?.(/* your args */);
  } catch {
    // plugin not installed -> ignore
  }
}
