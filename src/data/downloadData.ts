export type PlatformId = 'windows' | 'android';

export interface PlatformDownloadSpec {
  id: PlatformId;
  label: string;
  badgeLabel: string;
  packageType: string;
  osRequirement: string;
  architecture: string;
  installSteps: string[];
}

export interface InstallStep {
  number: string;
  title: string;
  description: string;
  iconName: 'download' | 'install' | 'login' | 'listen';
}

export interface DesktopBenefit {
  id: string;
  title: string;
  description: string;
  iconName: 'offline' | 'audio' | 'desktop' | 'connect';
}

export const PLATFORM_SPECS: Record<PlatformId, PlatformDownloadSpec> = {
  windows: {
    id: 'windows',
    label: 'Windows (64-bit)',
    badgeLabel: 'FOR WINDOWS PC',
    packageType: 'Windows Desktop Installer (.exe)',
    osRequirement: 'Windows 11 or Windows 10 (64-bit)',
    architecture: 'x86_64 (64-bit PC)',
    installSteps: [
      'Select Download for Windows (64-bit) when the official Windows installer package is published.',
      'Open the verified Jin Sonic Windows installer to start setup.',
      'Sign in with your Jin Sonic account inside the desktop app.',
      'Download your playlists for offline playback without Wi-Fi.',
    ],
  },
  android: {
    id: 'android',
    label: 'Android',
    badgeLabel: 'FOR ANDROID',
    packageType: 'Android Application Package (.apk)',
    osRequirement: 'Android 9.0 (Pie) or higher',
    architecture: 'ARM64 / ARMv7',
    installSteps: [
      'Select Download for Android when the official Android build is published.',
      'Open the Android package on your phone and confirm installation permissions.',
      'Launch Jin Sonic and sign in to sync your saved music library.',
      'Save albums and tracks locally for offline listening on the go.',
    ],
  },
};

export const INSTALL_STEPS: InstallStep[] = [
  {
    number: '01',
    title: 'Get Installer',
    description: 'Select Windows PC or Android above to view platform setup.',
    iconName: 'download',
  },
  {
    number: '02',
    title: 'Install App',
    description: 'Run the official installer on your Windows PC or Android device.',
    iconName: 'install',
  },
  {
    number: '03',
    title: 'Sign In',
    description: 'Connect your account inside the Jin Sonic app.',
    iconName: 'login',
  },
  {
    number: '04',
    title: 'Listen Offline',
    description: 'Save songs locally and listen anytime without Wi-Fi.',
    iconName: 'listen',
  },
];

export const DESKTOP_BENEFITS: DesktopBenefit[] = [
  {
    id: 'offline',
    title: 'Offline Playback',
    description:
      'Download songs, playlists, and full albums directly to your PC for offline listening anywhere.',
    iconName: 'offline',
  },
  {
    id: 'audio',
    title: 'High-Quality Audio',
    description:
      'Enjoy crisp, immersive music playback at up to 320 kbps streaming quality.',
    iconName: 'audio',
  },
  {
    id: 'desktop',
    title: 'Desktop Integration',
    description:
      'Control your music with PC hotkeys, media controls, and background playback.',
    iconName: 'desktop',
  },
  {
    id: 'connect',
    title: 'Jin Sonic Connect',
    description:
      'Switch audio seamlessly between your Windows PC and Android devices.',
    iconName: 'connect',
  },
];

export const REGIONS = [
  'India (English)',
  'United States (English)',
  'United Kingdom (English)',
  'Japan (日本語)',
  'Germany (Deutsch)',
];
