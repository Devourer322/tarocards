/** Физическое устройство + `adb reverse tcp:3000 tcp:3000`. Эмулятор: задайте 10.0.2.2 в `.env`. */
const DEFAULT_API = 'http://127.0.0.1:3000';

function readEnv(key: string): string {
  const value = process.env[key];
  return typeof value === 'string' ? value.trim() : '';
}

export const API_BASE_URL = (readEnv('API_BASE_URL') || DEFAULT_API).replace(/\/$/, '');

export const GOOGLE_WEB_CLIENT_ID = readEnv('GOOGLE_WEB_CLIENT_ID');