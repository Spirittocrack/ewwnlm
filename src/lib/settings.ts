// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { invoke } from "@tauri-apps/api/core";
import type { Settings } from "./types";

/** Read `%LOCALAPPDATA%\Void\settings.json` through the Rust command. */
export async function loadSettings(): Promise<Settings> {
  return await invoke<Settings>("get_settings");
}

/** Validate and atomically save the settings through the Rust command. */
export async function saveSettings(settings: Settings): Promise<void> {
  await invoke("save_settings", { settings });
}
