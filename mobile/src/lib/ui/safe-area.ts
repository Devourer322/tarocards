import { Platform } from 'react-native';
import type { EdgeInsets } from 'react-native-safe-area-context';

/** Типичная высота 3-кнопочной панели навигации (dp). */
export const ANDROID_NAV_BAR_FALLBACK_DP = 48;

/**
 * Android edge-to-edge (`gradle.properties`: edgeToEdgeEnabled) часто даёт bottom=0.
 * Резервируем место под системную навигацию, если inset не пришёл.
 */
export function resolveBottomInset(insets: EdgeInsets): number {
  if (Platform.OS === 'android') {
    return Math.max(insets.bottom, ANDROID_NAV_BAR_FALLBACK_DP);
  }

  return Math.max(insets.bottom, 12);
}

export function resolveTopInset(insets: EdgeInsets): number {
  return Math.max(insets.top, Platform.OS === 'android' ? 8 : 0);
}