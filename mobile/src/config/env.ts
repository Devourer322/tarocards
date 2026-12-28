/** Физическое устройство + `adb reverse tcp:3000 tcp:3000`. Эмулятор: задайте 10.0.2.2 в `.env`. */
const DEFAULT_API = 'http://127.0.0.1:3000';

function trimEnv(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Важно: только статический `process.env.VAR` — babel-plugin-inline-dotenv
 * не подставляет значения при `process.env[dynamicKey]`.
 */
const API_BASE_URL_RAW = trimEnv(process.env.API_BASE_URL);

export const API_BASE_URL = (API_BASE_URL_RAW || DEFAULT_API).replace(/\/$/, '');

export const GOOGLE_WEB_CLIENT_ID = trimEnv(process.env.GOOGLE_WEB_CLIENT_ID);

/** iOS OAuth client id из Google Cloud (тип iOS, bundle com.arkana.app). Не Web и не Android id. */
export const GOOGLE_IOS_CLIENT_ID = trimEnv(process.env.GOOGLE_IOS_CLIENT_ID);