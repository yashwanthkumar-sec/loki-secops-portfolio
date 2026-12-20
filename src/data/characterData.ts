export interface Character {
  id: string;
  name: string;
  alias: string;
  role: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  stats: {
    age: string;
    location: string;
    status: string;
  };
}

export const CHARACTERS: Character[] = [
  {
    id: 'operator',
    name: 'LOKI',
    alias: 'YASHWANTH KUMAR S',
    role: 'THE OPERATOR',
    tagline: 'TIER-1 SOC ANALYST | VAPT | JUNIOR PENETRATION TESTER',
    description: 'Cybersecurity undergraduate at CITNC focused on surgical precision in VAPT and SOC analysis. Building the future of digital defense through hands-on lab work across OWASP targets, Wazuh SIEM, and MITRE ATT&CK mappings.',
    image: './assets/yashwanth_studio_portrait_1797677752592.jpg',
    accent: '#E61E32',
    stats: {
      age: '20',
      location: 'BENGALURU, INDIA',
      status: 'OPEN TO INTERNSHIPS',
    },
  },
  {
    id: 'defendx',
    name: 'DEFENDX',
    alias: 'TECHNICAL & CYBERSECURITY CLUB',
    role: 'CLUB FOUNDER & LEAD',
    tagline: 'PEER-LEARNING // SQUAD COORDINATION // CITNC',
    description: 'Founding lead of the DefendX Technical & Cybersecurity Club. Driving peer learning, lab onboarding, and CTF squad coordination across the campus since November 2025.',
    image: './assets/yashwanth_loki_logo_1797678000841.jpg',
    accent: '#FFFFFF',
    stats: {
      age: 'Since Nov 2025',
      location: 'CITNC, BENGALURU',
      status: 'ACTIVE',
    },
  },
  {
    id: 'vapt',
    name: 'VAPT',
    alias: 'WEB & NETWORK LAB',
    role: 'OFFENSIVE SPECIALIST',
    tagline: 'RECON // ENUM // EXPLOIT // REMEDIATE',
    description: 'In-depth vulnerability assessment across OWASP targets. Mastering Burp Suite, Nmap, and Metasploit to secure web and network infrastructures.',
    image: './assets/lab-vapt-banner.png',
    accent: '#E61E32',
    stats: {
      age: 'ONGOING',
      location: 'DOCKERIZED LAB ENV',
      status: 'ACTIVE CASES',
    },
  },
  {
    id: 'soc',
    name: 'SOC',
    alias: 'TIER-1 SOC LAB',
    role: 'DEFENSIVE TRIAGE',
    tagline: 'ALERT // TRIAGE // DETECT // HARDEN',
    description: 'Home-lab log monitoring, alert validation, incident scoping, and MITRE ATT&CK tactic mapping. Bridging attacker knowledge with blue-team clarity to detect and contain threats quickly.',
    image: './assets/soc-command-bg.png',
    accent: '#FFFFFF',
    stats: {
      age: 'LAB SERIES',
      location: 'KALI · PARROT · UBUNTU',
      status: 'MONITORING',
    },
  },
  {
    id: 'intentshield',
    name: 'INTENTSHIELD',
    alias: 'WEB3 HACKATHON BACKEND',
    role: 'BACKEND CO-DEVELOPER',
    tagline: 'WEB3 // CYBERSECURITY // VALIDATION',
    description: 'Collaborative Web3 and cybersecurity hackathon project focused on protecting user transaction intent from manipulation. Co-engineered backend validation paths with offensive abuse awareness.',
    image: './assets/mono-hero-art.png',
    accent: '#E61E32',
    stats: {
      age: 'OCT 2025',
      location: 'HACKATHON BUILD',
      status: 'COMPLETED',
    },
  },
];