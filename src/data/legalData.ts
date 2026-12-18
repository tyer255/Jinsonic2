export type LegalPageId =
  | 'legal'
  | 'privacy-center'
  | 'privacy-policy'
  | 'cookies'
  | 'about-ads';

export interface LegalSectionBlock {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface LegalDocumentPage {
  id: LegalPageId;
  label: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  sections: LegalSectionBlock[];
}

export const LEGAL_DOCUMENTS: LegalDocumentPage[] = [
  {
    id: 'legal',
    label: 'Legal',
    title: 'Legal & Terms of Use',
    subtitle: 'Terms governing use of the Jin Sonic website and Windows / Android applications.',
    effectiveDate: 'Effective: December 2026',
    sections: [
      {
        heading: '1. Scope of Service',
        body: 'Jin Sonic provides desktop and mobile software designed for music discovery, playback, and offline listening strictly on supported Windows (64-bit) PCs and Android devices. By accessing this website or installing Jin Sonic software, you agree to comply with these Terms of Use.',
      },
      {
        heading: '2. Software License & Acceptable Use',
        body: 'Jin Sonic grants you a limited, non-exclusive, non-transferable license to download and use the Jin Sonic client on personal Windows and Android hardware solely for personal, non-commercial audio playback.',
        bullets: [
          'You may not reverse-engineer, decompile, redistribute, or repackage Jin Sonic binaries without explicit authorization.',
          'Offline cached audio files created inside Jin Sonic are licensed strictly for playback within the Jin Sonic application.',
          'You are responsible for keeping your account credentials secure and maintaining updated operating system security patches.',
        ],
      },
      {
        heading: '3. Intellectual Property',
        body: 'The Jin Sonic name, metallic wordmark, user interface layout, software architecture, and original design assets remain the exclusive property of Jin Sonic. Third-party artwork, song metadata, and audio recordings remain the property of their respective rightsholders.',
      },
      {
        heading: '4. Availability & Updates',
        body: 'Supported platforms currently include Windows 10/11 (64-bit) and Android 9.0+. Features, compatibility requirements, and release builds may evolve over time to improve audio performance, offline caching stability, and security.',
      },
    ],
  },
  {
    id: 'privacy-center',
    label: 'Privacy Center',
    title: 'Privacy Center',
    subtitle: 'How Jin Sonic puts control over your data, local cache, and preferences in your hands.',
    effectiveDate: 'Updated: December 2026',
    sections: [
      {
        heading: '1. Transparency First',
        body: 'Jin Sonic is built around straightforward, privacy-respecting audio playback. We avoid invasive telemetry on this download website and store only minimal client-side preferences needed for your interface experience.',
      },
      {
        heading: '2. Your Privacy Controls',
        body: 'Whether you browse our download page or listen using the Windows desktop or Android app, you maintain direct control over your information:',
        bullets: [
          'Local Offline Storage: Downloaded tracks stay stored locally on your Windows PC or Android device and can be cleared at any time from app settings.',
          'Region Preference: Choosing a language or region in the footer applies only to your display session.',
          'Reduced Motion Support: Jin Sonic respects your system reduced-motion accessibility setting automatically.',
        ],
      },
      {
        heading: '3. Zero Hidden Background Profiling',
        body: 'This landing website does not run third-party behavioral fingerprinting scripts or sell personal visitor information.',
      },
    ],
  },
  {
    id: 'privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    subtitle: 'Details on what information is processed, why it is needed, and how it is safeguarded.',
    effectiveDate: 'Effective: December 2026',
    sections: [
      {
        heading: '1. Information Processed',
        body: 'When visiting the Jin Sonic download portal, standard technical request logs (such as browser user agent and basic HTTP requests required to deliver page assets and video playback) may be handled transiently by hosting infrastructure. No personal registration form or payment data is collected on this page.',
      },
      {
        heading: '2. Application Data on Windows & Android',
        body: 'Inside the Jin Sonic desktop and mobile applications, data handling is restricted to features you actively use:',
        bullets: [
          'Library & Playback Preferences: Volume level, queue state, and saved favorites stay synchronized for your session.',
          'Offline Cache Files: Audio files saved for offline use remain encrypted or sandboxed within your device storage.',
          'Diagnostic Stability: Basic crash details, if opted into within the native client, are used exclusively to fix playback defects.',
        ],
      },
      {
        heading: '3. Data Retention & User Rights',
        body: 'We do not retain personal information beyond what is necessary to provide playback functionality or satisfy legal obligations. You can delete locally stored app data at any time by clearing Jin Sonic storage or uninstalling the application on Windows or Android.',
      },
    ],
  },
  {
    id: 'cookies',
    label: 'Cookies',
    title: 'Cookie & Local Storage Policy',
    subtitle: 'Clear breakdown of cookies and browser storage used on Jin Sonic.',
    effectiveDate: 'Effective: December 2026',
    sections: [
      {
        heading: '1. What This Website Uses',
        body: 'This Jin Sonic download page operates without advertising tracking cookies or third-party analytics cookies.',
      },
      {
        heading: '2. Strictly Necessary Browser Mechanics',
        body: 'Standard browser features may temporarily hold lightweight session state in memory while the page is open:',
        bullets: [
          'Selected Platform Tab: Remembers whether you are viewing Windows (64-bit) or Android setup information.',
          'Region Display Setting: Reflects your selected region label in the footer during your visit.',
          'Intro Playback State: Respects `?autostart=1` or your device reduced-motion preference.',
        ],
      },
      {
        heading: '3. Managing Browser Storage',
        body: 'Because no cross-site tracking cookies are placed by this application, no third-party ad opt-out is required. You can clear browser cache or site data anytime via your browser settings.',
      },
    ],
  },
  {
    id: 'about-ads',
    label: 'About Ads',
    title: 'About Ads & Sponsorship Transparency',
    subtitle: 'How Jin Sonic handles promotional content, ad-free experiences, and user choices.',
    effectiveDate: 'Effective: December 2026',
    sections: [
      {
        heading: '1. Zero Third-Party Ad Trackers Here',
        body: 'The Jin Sonic download website does not embed third-party ad networks, retargeting pixels, or programmatic ad auctions.',
      },
      {
        heading: '2. In-App Audio Experience',
        body: 'Our focus for Jin Sonic on Windows PC and Android is fast, uninterrupted music playback without intrusive visual popups or deceptive "fake download" ad banners.',
      },
      {
        heading: '3. Honest Download Links',
        body: 'Every download action on this official Jin Sonic page points strictly to Jin Sonic Windows (64-bit) and Android software releases—never bundled third-party adware or sponsored installers.',
      },
    ],
  },
];
