export interface Character {
  id: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
}

export const CHARACTERS: Character[] = [
  {
    id: 'operator',
    name: 'LOKI',
    role: 'THE OPERATOR',
    tagline: 'YASHWANTH KUMAR S // IMLOKI369',
    description: 'Cybersecurity undergraduate at CITNC focused on surgical precision in VAPT and SOC analysis. Building the future of digital defense through hands-on rigor.',
    image: './assets/yashwanth_studio_portrait_1797677752592.jpg',
    accent: '#E61E32',
  },
  {
    id: 'defendx',
    name: 'FOUNDER',
    role: 'DEFENDX LEADERSHIP',
    tagline: 'PEER-LEARNING // SQUAD COORDINATION',
    description: 'Founding lead of the DefendX Technical & Cybersecurity Club. Coordinating CTF teams and driving fundamental security awareness across the campus.',
    image: './assets/yashwanth_loki_logo_1797678000841.jpg',
    accent: '#FFFFFF',
  },
  {
    id: 'vapt',
    name: 'OFFENSIVE',
    role: 'VAPT SPECIALIST',
    tagline: 'RECON // ENUM // EXPLOIT',
    description: 'In-depth vulnerability assessment across OWASP targets. Mastering Burp Suite, Nmap, and Metasploit to secure web and network infrastructures.',
    image: './assets/lab-vapt-banner.png',
    accent: '#E61E32',
  },
  {
    id: 'soc',
    name: 'DEFENSIVE',
    role: 'SOC TRIAGE ANALYST',
    tagline: 'WAZUH SIEM // MITRE ATT&CK',
    description: 'Mapping alerts to foundational MITRE ATT&CK tactics. Bridging offensive knowledge with blue-team clarity to detect and contain threats.',
    image: './assets/soc-command-bg.png',
    accent: '#FFFFFF',
  },
];
