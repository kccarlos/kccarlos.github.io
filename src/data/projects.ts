export type Install =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'copy'; label: string; command: string }
  | { kind: 'pending'; label: string };

export interface Project {
  name: string;
  logo: string;
  platform: string;
  github?: string;
  install: Install[];
  stack: string[];
  description: string;
  status?: string;
}

// Sheepdog first, then newest first: the order I started building them in.
export const projects: Project[] = [
  {
    name: 'herdr-sheepdog',
    logo: '/projects/herdr-sheepdog.png?v=2',
    platform: 'macOS · Linux · iOS · Web',
    github: 'https://github.com/kccarlos/herdr-sheepdog',
    install: [
      { kind: 'link', label: 'Website', href: 'https://sheepdog.top/' },
      { kind: 'copy', label: 'herdr plugin', command: 'herdr plugin install kccarlos/herdr-sheepdog' },
      { kind: 'copy', label: 'brew install', command: 'brew install kccarlos/tap/sheepdog' },
      { kind: 'link', label: 'iOS TestFlight', href: 'https://testflight.apple.com/join/bjCaFYgK' },
    ],
    stack: ['Go', 'Swift', 'JavaScript'],
    description: 'Manage your herdr coding agents by voice: hear who needs you and what finished, then answer by speaking or with a tap, from your iPhone, your Mac or a browser. Start without an AI key and add a voice later, or let your AI assistant hand over a plan for your agents to build.',
  },
  {
    name: 'WukongMind',
    logo: '/projects/wukongmind.png',
    platform: 'iOS · iPadOS · Chrome',
    github: 'https://github.com/kccarlos/WuKongMind',
    // Neither version is in a store yet: TestFlight for iOS, build from source for Chrome.
    install: [
      { kind: 'link', label: 'Website', href: 'https://kccarlos.github.io/WuKongMind/' },
      { kind: 'link', label: 'iOS TestFlight', href: 'https://testflight.apple.com/join/t5RNVr7M' },
      { kind: 'link', label: 'Chrome: build from source', href: 'https://github.com/kccarlos/WuKongMind/tree/main/Extension' },
    ],
    stack: ['Swift', 'SwiftUI', 'TypeScript', 'Manifest V3'],
    description:
      'Make any web page work your way: say what you want in one sentence and an AI agent reads and changes the page, keeping the change as a site script only if you approve it. A browser for iPhone and iPad, plus a Chrome side-panel extension.',
  },
  {
    name: 'KVoice',
    logo: '/projects/kvoice.png',
    platform: 'macOS 15+ · iOS 26+',
    github: 'https://github.com/kccarlos/kvoice',
    install: [
      { kind: 'link', label: 'Website', href: 'https://kccarlos.github.io/kvoice/' },
      { kind: 'copy', label: 'brew install', command: 'brew install --cask kccarlos/tap/kvoice' },
      { kind: 'link', label: 'Download DMG', href: 'https://github.com/kccarlos/kvoice/releases/latest' },
      { kind: 'link', label: 'iOS TestFlight', href: 'https://testflight.apple.com/join/WzN5CnG6' },
    ],
    stack: ['Swift', 'SwiftUI', 'Core ML'],
    description:
      'Hold a hotkey, speak, and get finished text in any Mac app; on iPhone, dictate from the keyboard or the Action Button. Private on-device speech-to-text with optional AI actions.',
  },
  {
    name: 'Forumind',
    logo: '/projects/forumind.png',
    platform: 'iOS · iPadOS',
    github: 'https://github.com/kccarlos/forumind',
    // Not on the App Store yet: add its link here once it is live.
    install: [
      { kind: 'link', label: 'Website', href: 'https://mobile.forumind.top/' },
      { kind: 'link', label: 'iOS TestFlight', href: 'https://testflight.apple.com/join/XsfttG4P' },
    ],
    stack: ['Swift', 'SwiftUI', 'Foundation Models', 'CloudKit'],
    description:
      'An AI reading companion for forums on iPhone and iPad: summaries, chat, and "Ask the forum" answers with sources, for Discourse, WordPress and Hacker News.',
  },
  {
    name: 'Forumind',
    logo: '/projects/forumind-extension.png',
    platform: 'Chrome · Edge',
    github: 'https://github.com/kccarlos/DiscourseCopilot',
    install: [
      { kind: 'link', label: 'Website', href: 'https://forumind.top/' },
      {
        kind: 'link',
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/discoursecopilot/dpngnaiiofobfjleabbhnfmdflddnhac',
      },
      {
        kind: 'link',
        label: 'Edge Add-ons',
        href: 'https://microsoftedge.microsoft.com/addons/detail/cjbpgigbkfdcgdmlpifklpoklpnbkhmp',
      },
    ],
    stack: ['JavaScript', 'Manifest V3'],
    description:
      'Forumind in your desktop browser (formerly DiscourseCopilot): AI summaries, follow-up chat and a cited research copilot in a side panel, for Discourse, WordPress, Reddit and Hacker News. Bring your own AI provider.',
  },
  {
    name: 'delphicourier',
    logo: '/projects/delphicourier.png',
    platform: 'MCP server · Node 22+',
    github: 'https://github.com/kccarlos/delphicourier',
    install: [{ kind: 'copy', label: 'npx', command: 'npx -y delphicourier' }],
    stack: ['TypeScript', 'MCP'],
    description: 'Lets a coding agent delegate hard queries to more powerful models.',
  },
  {
    name: 'gitcontext',
    logo: '/projects/gitcontext.png',
    platform: 'Web · macOS · Windows · Linux',
    github: 'https://github.com/kccarlos/gitcontext',
    install: [
      { kind: 'copy', label: 'brew install', command: 'brew install --cask kccarlos/tap/gitcontext' },
      { kind: 'link', label: 'Open web app', href: 'https://kccarlos.github.io/gitcontext/' },
      { kind: 'link', label: 'Download', href: 'https://github.com/kccarlos/gitcontext/releases/latest' },
    ],
    stack: ['TypeScript', 'React', 'Tauri'],
    description: 'Build the perfect context of your codebase for your AI chatbot.',
  },
];
