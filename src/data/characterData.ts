export interface CharacterDossier {
  id: string;
  codename: string;
  alias: string;
  leftMetaLabel: string;
  leftMetaValue: string;
  rightTraitsLine1: string;
  rightTraitsLine2: string;
  quote: string;
  image: string;
  imageAlt: string;
  portraitImage: string;
  portraitLabel: string;
  portraitName: string;
  glowColor: string;
  targetSection: string;
}

export const CHARACTER_DOSSIERS: CharacterDossier[] = [
  {
    id: 'loki-operator',
    codename: 'LOKI',
    alias: 'YASHWANTH',
    leftMetaLabel: 'CLEARANCE',
    leftMetaValue: 'TIER-1 SOC · VAPT',
    rightTraitsLine1: 'ANALYST, PENTESTER',
    rightTraitsLine2: 'B.E. CYBER SECURITY ’28',
    quote:
      '"Understanding how systems break is the shortest path to defending them. Precision beats noise."',
    image: './assets/yashwanth-enhanced.png',
    imageAlt: 'Yashwanth Kumar S (LOKI) — Tier-1 SOC Analyst & VAPT Studio Portrait',
    portraitImage: './assets/loki-logo.png',
    portraitLabel: 'OPERATOR HANDLE',
    portraitName: 'IMLOKI369 · BENGALURU',
    glowColor: 'rgba(230, 30, 50, 0.24)',
    targetSection: 'about',
  },
  {
    id: 'vapt-specialist',
    codename: 'OFFENSIVE',
    alias: 'WEB VAPT',
    leftMetaLabel: 'DISCIPLINE',
    leftMetaValue: 'OWASP TOP 10',
    rightTraitsLine1: 'BURP SUITE, SQLMAP',
    rightTraitsLine2: 'JUICE SHOP · DVWA · WEBGOAT',
    quote:
      '"Intercept, enumerate, validate—every IDOR, SQLi, and broken access control mapped with CVE/CVSS rigor."',
    image: './assets/lab-vapt-banner.png',
    imageAlt: 'Web Application VAPT Labs — OWASP Top 10 Assessment',
    portraitImage: './assets/yashwanth-anime-avatar.jpg',
    portraitLabel: 'LEAD ASSESSOR',
    portraitName: 'YASHWANTH KUMAR S',
    glowColor: 'rgba(230, 30, 50, 0.22)',
    targetSection: 'works',
  },
  {
    id: 'soc-defender',
    codename: 'DEFENDER',
    alias: 'SOC TRIAGE',
    leftMetaLabel: 'TELEMETRY',
    leftMetaValue: 'WAZUH SIEM',
    rightTraitsLine1: 'WIRESHARK, MITRE ATT&CK',
    rightTraitsLine2: 'ALERT & INCIDENT TRIAGE',
    quote:
      '"Good SOC work is pattern recognition under pressure—correlating raw pcaps and auth logs in real time."',
    image: './assets/soc-command-bg.png',
    imageAlt: 'Tier-1 SOC Command & Wazuh SIEM Defensive Lab',
    portraitImage: './assets/yashwanth-anime-avatar.jpg',
    portraitLabel: 'SOC ANALYST',
    portraitName: 'YASHWANTH KUMAR S',
    glowColor: 'rgba(234, 231, 223, 0.16)',
    targetSection: 'expertise',
  },
  {
    id: 'network-recon',
    codename: 'RECON',
    alias: 'NET PENTEST',
    leftMetaLabel: 'RANGE',
    leftMetaValue: 'METASPLOITABLE 2',
    rightTraitsLine1: 'NMAP, METASPLOIT',
    rightTraitsLine2: 'TCP/IP · DNS · PACKET TRACE',
    quote:
      '"Quiet surface discovery first. Every open port and legacy daemon verified inside isolated cyber ranges."',
    image: './assets/mono-gallery-01.png',
    imageAlt: 'Network Pentesting Labs — Nmap and Metasploit Range',
    portraitImage: './assets/yashwanth-anime-avatar.jpg',
    portraitLabel: 'OPERATOR',
    portraitName: 'YASHWANTH KUMAR S',
    glowColor: 'rgba(230, 30, 50, 0.18)',
    targetSection: 'works',
  },
  {
    id: 'defendx-founder',
    codename: 'DEFENDX',
    alias: 'FOUNDER',
    leftMetaLabel: 'LEADERSHIP',
    leftMetaValue: 'CITNC · NOV 2025',
    rightTraitsLine1: 'CLUB LEAD, CTF CAPTAIN',
    rightTraitsLine2: 'TRYHACKME · INCTF · INTENTSHIELD',
    quote:
      '"Growth compounds faster when the whole squad levels up together—building peer-led labs and CTF teams."',
    image: './assets/mono-hero-art.png',
    imageAlt: 'DefendX Technical & Cybersecurity Club Leadership',
    portraitImage: './assets/yashwanth-anime-avatar.jpg',
    portraitLabel: 'FOUNDER & LEAD',
    portraitName: 'YASHWANTH KUMAR S',
    glowColor: 'rgba(234, 231, 223, 0.18)',
    targetSection: 'terminal',
  },
];
