import type { ExpoConfig } from 'expo/config';

const APP_ENV = process.env.APP_ENV ?? 'development';
const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:5000/api';

const config: ExpoConfig = {
  name: APP_ENV === 'production' ? 'Proje Takip' : `Proje Takip (${APP_ENV})`,
  slug: 'proje-takip-mobile',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'projetakip',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#F8FAFC',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.erarf.projetakip',
  },
  android: {
    package: 'com.erarf.projetakip',
    adaptiveIcon: {
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
      backgroundColor: '#E8F0FE',
    },
  },
  web: { favicon: './assets/favicon.png', bundler: 'metro' },
  plugins: [
    'expo-router',
    'expo-secure-store',
    ['expo-notifications', { icon: './assets/icon.png', color: '#2563EB' }],
  ],
  experiments: { typedRoutes: true },
  extra: {
    appEnv: APP_ENV,
    apiUrl,
    useMockApi: process.env.EXPO_PUBLIC_USE_MOCK_API !== 'false',
    eas: { projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID ?? '' },
  },
};

export default config;
