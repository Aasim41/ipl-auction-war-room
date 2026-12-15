import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.auctionxi.app',
  appName: 'IPL Manager',
  webDir: 'out',
  backgroundColor: '#0b1120',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#f59e0b',
      sound: 'beep.wav',
    },
  },
};

export default config;
