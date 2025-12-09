import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.anushka.mobiletest',
  appName: 'mobile-test',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    allowNavigation: ['localhost']
  },
  ios: {
    scrollEnabled: false,
    preferredContentMode: 'mobile',
    contentInset: 'always',
    // Custom URL scheme for OAuth callbacks
    scheme: 'mobiletest'
  }
};

export default config;
