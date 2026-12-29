import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { AppleButton } from '@invertase/react-native-apple-authentication';

type Props = {
  showApple: boolean;
  busy: boolean;
  onGooglePress: () => void;
  onApplePress: () => void;
};

export function OAuthSignInButtons({ showApple, busy, onGooglePress, onApplePress }: Props) {
  return (
    <View style={styles.stack} pointerEvents={busy ? 'none' : 'auto'}>
      {busy ? (
        <View style={styles.busyOverlay}>
          <ActivityIndicator color="#5f6368" />
        </View>
      ) : null}
      <GoogleSigninButton
        size={GoogleSigninButton.Size.Wide}
        color={GoogleSigninButton.Color.Light}
        disabled={busy}
        onPress={onGooglePress}
        style={styles.google}
      />
      {showApple ? (
        <AppleButton
          buttonStyle={AppleButton.Style.WHITE}
          buttonType={AppleButton.Type.SIGN_IN}
          cornerRadius={8}
          style={styles.apple}
          onPress={onApplePress}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    width: '100%',
    alignItems: 'stretch',
  },
  busyOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 16, 40, 0.35)',
    borderRadius: 8,
    marginTop: 0,
  },
  google: {
    width: '100%',
    height: 48,
  },
  apple: {
    width: '100%',
    height: 48,
    marginTop: 10,
  },
});