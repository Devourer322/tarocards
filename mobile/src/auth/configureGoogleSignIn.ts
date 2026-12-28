import { Platform } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_IOS_CLIENT_ID, GOOGLE_WEB_CLIENT_ID } from '../config/env';

let configured = false;

/** Google Sign-In настроен достаточно для текущей платформы. */
export function isGoogleSignInConfigured(): boolean {
  if (!GOOGLE_WEB_CLIENT_ID) {
    return false;
  }
  if (Platform.OS === 'ios') {
    return Boolean(GOOGLE_IOS_CLIENT_ID);
  }
  return true;
}

/**
 * Вызывать перед signIn. На iOS без iosClientId / plist configure() падает нативно —
 * поэтому при старте приложения (гостевой режим) не вызываем.
 */
export function configureGoogleSignIn(): void {
  if (configured || !isGoogleSignInConfigured()) {
    return;
  }

  GoogleSignin.configure({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    iosClientId: Platform.OS === 'ios' ? GOOGLE_IOS_CLIENT_ID : undefined,
    offlineAccess: false,
  });
  configured = true;
}