
import { CapacitorConfig } from '@capacitor/core';

const config: CapacitorConfig = {
  appId: 'app.lovable.8dd08b77942a48728c4dc9dcc0e43aa5',
  appName: 'car-dream-calculator',
  webDir: 'dist',
  server: {
    url: 'https://8dd08b77-942a-4872-8c4d-c9dcc0e43aa5.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#000000',
      showSpinner: false
    }
  }
};

export default config;
