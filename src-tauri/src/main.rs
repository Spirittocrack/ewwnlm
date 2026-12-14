// free signals: https://194-242-56-10.sslip.io/m/gh
// Prevents an additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    void_lib::run()
}
