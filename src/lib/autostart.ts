// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { invoke } from "@tauri-apps/api/core";
import type { AutostartStatus } from "./types";

/** Read the live per-user Run value and whether this build may change it. */
export async function loadAutostart(): Promise<AutostartStatus> {
  return await invoke<AutostartStatus>("autostart_status");
}

/** Apply the toggle immediately through the Rust command. */
export async function saveAutostart(
  enabled: boolean,
): Promise<AutostartStatus> {
  return await invoke<AutostartStatus>("set_autostart", { enabled });
}
