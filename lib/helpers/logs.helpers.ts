/* eslint-disable no-undef */
const ENABLE_LOGS = true;

export const CustomCLogs = (...message: any[]) => {
    if (ENABLE_LOGS) {
        console.log(...message);
    }
}
