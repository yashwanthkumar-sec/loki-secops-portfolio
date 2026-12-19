export type SkillGroup = 'ALL' | 'VAPT' | 'SOC' | 'TOOLS' | 'NET' | 'OS';

export interface SkillRow {
  name: string;
  group: Exclude<SkillGroup, 'ALL'>;
  pct: number;
  note: string;
}

export interface GalleryCase {
  id: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  year: string;
  image: string;
  span: string;
  aspect: string;
  summary: string;
  targets: string[];
  tools: string[];
  highlights: string[];
  steps: {
    phase: 'Recon' | 'Enum' | 'Exploit' | 'Detection' | 'Remediation';
    desc: string;
    cmd?: string;
  }[];
}

export interface PhilosophyTab {
  id: string;
  label: string;
  paragraphs: string[];
}

export interface CapabilityItem {
  num: string;
  title: string;
  tools: string[];
  paragraphs: string[];
}

export const OPERATOR = {
  name: 'Yashwanth Kumar S',
  brandFirst: 'LOKI',
  brandSecond: 'SECOPS',
  alias: 'Imloki369',
  roles: 'Tier-1 SOC Analyst | VAPT | Junior Penetration Tester',
  location: 'Bengaluru, India',
  education: 'B.E. CSE (Cyber Security)',
  institution: 'Cambridge Institute of Technology North Campus (VTU)',
  expectedGrad: 'Expected 2028',
  email: 'yashwath.1aj24cy067.nc@cambridge.edu.in',
  phone: '+91 9113995108',
  linkedin: 'https://in.linkedin.com/in/yashwanthkumar-soc',
  tryhackme: 'https://tryhackme.com/p/yashwanthkumar067',
  summary:
    'Cybersecurity undergraduate (B.E. CSE – Cyber Security) with hands-on Vulnerability Assessment and Penetration Testing experience across web and network lab environments, including Reconnaissance, Enumeration, and Exploitation of OWASP Top 10 flaws using Nmap, Burp Suite, sqlmap, and Metasploit. Building defensive foundations in Packet Analysis, Linux Hardening, MITRE ATT&CK, and Wazuh SIEM to support Alert Triage and Incident Triage. Active CTF player and founder of the DefendX cybersecurity club.',
};

export const PHILOSOPHY_TABS: PhilosophyTab[] = [
  {
    id: 'offensive',
    label: 'OFFENSIVE MINDSET:',
    paragraphs: [
      'UNDERSTANDING HOW SYSTEMS BREAK IS THE SHORTEST PATH TO DEFENDING THEM. EVERY ASSESSMENT BEGINS WITH QUIET RECONNAISSANCE, SYSTEMATIC ENUMERATION, AND EVIDENCE-FIRST VALIDATION.',
      'ACROSS OWASP JUICE SHOP, WEBGOAT, DVWA, AND METASPLOITABLE 2, I PRACTICE MANUAL AND AUTOMATED TESTING—PAIRING BURP SUITE AND NMAP WITH CVE/CVSS PRIORITIZATION.',
      'PRECISION BEATS NOISE. CLEAN REPRODUCTION STEPS AND CLEAR REMEDIATION MATTER MORE THAN LOUD PAYLOADS.',
    ],
  },
  {
    id: 'defensive',
    label: 'DEFENSIVE DISCIPLINE:',
    paragraphs: [
      'GOOD SOC WORK IS PATTERN RECOGNITION UNDER PRESSURE. INSPECTING RAW TCP/IP, DNS, AND HTTP/HTTPS TRAFFIC IN WIRESHARK TRAINS THE EYE TO SPOT WHAT DOES NOT BELONG.',
      'IN ISOLATED UBUNTU, KALI, AND PARROT OS LABS, I CORRELATE ATTACK TRACES WITH LOG ANALYSIS, ALERT TRIAGE, LINUX HARDENING, AND FOUNDATIONAL MITRE ATT&CK TACTICS.',
      'EVERY EXPLOIT PERFORMED IN A LAB GETS MAPPED BACK TO HOW A TIER-1 ANALYST WOULD DETECT AND CONTAIN IT.',
    ],
  },
  {
    id: 'lab-ethos',
    label: 'LAB ETHOS:',
    paragraphs: [
      'ALL OFFENSIVE TESTING HAPPENS STRICTLY INSIDE AUTHORIZED, ISOLATED VIRTUALBOX, VMWARE, AND DOCKERIZED CYBER RANGES.',
      'DOCUMENTATION IS PART OF THE CRAFT: CAPTURING COMMANDS, PACKET EVIDENCE, ROOT CAUSES, AND PRACTICAL FIXES SO EVERY LAB BUILDS A REPEATABLE PLAYBOOK.',
      'NO FABRICATED ENTERPRISE BUZZWORDS—ONLY TOOLS, PROTOCOLS, AND WORKFLOWS ACTUALLY PRACTICED HANDS-ON.',
    ],
  },
  {
    id: 'leadership',
    label: 'LEADERSHIP:',
    paragraphs: [
      'AS FOUNDER & LEAD OF DEFENDX TECHNICAL & CYBERSECURITY CLUB (CITNC, NOV 2025 – PRESENT), I BUILD A PEER-LEARNING SPACE AROUND FUNDAMENTALS AND HANDS-ON PRACTICE.',
      'PLANNING SESSIONS, GUIDING LAB SETUPS, AND COORDINATING CTF TEAMS SHARPEN THE EXACT COMMUNICATION AND TEAMWORK REQUIRED INSIDE REAL SOC AND VAPT TEAMS.',
      'GROWTH COMPOUNDS FASTER WHEN THE WHOLE SQUAD LEVELS UP TOGETHER.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = ['ALL', 'VAPT', 'SOC', 'TOOLS', 'NET', 'OS'];

export const SKILL_ROWS: SkillRow[] = [
  { name: 'OWASP TOP 10 (SQLi / XSS / IDOR / CSRF)', group: 'VAPT', pct: 86, note: 'Burp Suite, sqlmap, manual testing' },
  { name: 'RECONNAISSANCE, SCANNING & ENUMERATION', group: 'VAPT', pct: 88, note: 'Nmap, surface discovery, NSE' },
  { name: 'VULNERABILITY ASSESSMENT & CVE/CVSS', group: 'VAPT', pct: 82, note: 'Severity triage & prioritization' },
  { name: 'PENETRATION TESTING & EXPLOITATION (LABS)', group: 'VAPT', pct: 79, note: 'Metasploit, Juice Shop, DVWA' },
  { name: 'PACKET & LOG ANALYSIS', group: 'SOC', pct: 83, note: 'Wireshark, Linux auth & HTTP logs' },
  { name: 'ALERT & INCIDENT TRIAGE (LAB-LEVEL)', group: 'SOC', pct: 79, note: 'Validation, scoping, escalation' },
  { name: 'LINUX HARDENING & MITRE ATT&CK', group: 'SOC', pct: 77, note: 'Foundational tactics & baselines' },
  { name: 'WAZUH SIEM & SECURITY MONITORING', group: 'SOC', pct: 75, note: 'Home-lab agent alerts & review' },
  { name: 'NMAP · BURP SUITE · SQLMAP · METASPLOIT', group: 'TOOLS', pct: 86, note: 'Primary offensive lab kit' },
  { name: 'WIRESHARK · HASHCAT · JOHN THE RIPPER', group: 'TOOLS', pct: 80, note: 'Packet & credential auditing' },
  { name: 'OSI MODEL · TCP/IP · SUBNETTING BASICS', group: 'NET', pct: 84, note: 'Core network troubleshooting' },
  { name: 'HTTP/HTTPS · DNS · PACKET INSPECTION', group: 'NET', pct: 85, note: 'Web & transport protocol flows' },
  { name: 'KALI LINUX · PARROT OS · UBUNTU · WIN 11', group: 'OS', pct: 86, note: 'Multi-OS testing & admin' },
  { name: 'BASH · GIT · VIRTUALBOX · VMWARE · DOCKER', group: 'OS', pct: 82, note: 'Isolated cyber-range workflow' },
];

export const GALLERY_CASES: GalleryCase[] = [
  {
    id: 'web-vapt',
    index: '01',
    tag: 'WEB VAPT',
    title: 'Web Application VAPT Labs',
    subtitle: 'OWASP Juice Shop · WebGoat · DVWA',
    year: 'ONGOING',
    image: './assets/lab-vapt-banner.png',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
    summary:
      'Manual and automated vulnerability assessments across intentionally vulnerable OWASP applications—uncovering SQLi, XSS, IDOR, CSRF, and Broken Access Control with CVE/CVSS scoring.',
    targets: ['OWASP Juice Shop', 'OWASP WebGoat', 'DVWA'],
    tools: ['Burp Suite', 'sqlmap', 'Docker', 'HTTP/HTTPS'],
    highlights: [
      'Intercepted and tampered authenticated HTTP/HTTPS requests in Burp Suite to uncover IDOR and Broken Access Control.',
      'Validated SQL Injection, XSS, and CSRF manually and with sqlmap inside isolated lab scope.',
      'Prioritized critical vs low-impact findings using CVE references and CVSS severity scoring.',
    ],
    steps: [
      { phase: 'Recon', desc: 'Mapped routes, forms, cookies, and API endpoints inside Dockerized targets.' },
      { phase: 'Enum', desc: 'Proxied user flows through Burp Suite to catalogue parameters and role boundaries.' },
      { phase: 'Exploit', desc: 'Executed controlled PoCs for OWASP Top 10 flaws.', cmd: 'sqlmap -u "http://target.lab/items?id=1" --batch --banner' },
      { phase: 'Detection', desc: 'Reviewed HTTP request logs for SQL syntax anomalies and error bursts.' },
      { phase: 'Remediation', desc: 'Documented parameterized queries, strict authorization checks, CSRF tokens, and encoding.' },
    ],
  },
  {
    id: 'network-pt',
    index: '02',
    tag: 'NETWORK PT',
    title: 'Network Pentesting Labs',
    subtitle: 'Nmap · Metasploit · Metasploitable 2 · Wireshark',
    year: 'LAB SERIES',
    image: './assets/mono-gallery-01.png',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
    summary:
      'End-to-end internal network penetration testing in isolated VirtualBox/VMware subnets, correlating Nmap & Metasploit validation against raw Wireshark packet captures.',
    targets: ['Metasploitable 2', 'Host-Only Virtual Subnet'],
    tools: ['Nmap', 'Metasploit', 'Wireshark', 'VirtualBox', 'VMware'],
    highlights: [
      'Ran TCP/SYN and service-version scans with Nmap to fingerprint exposed daemons and misconfigurations.',
      'Exploited legacy services on Metasploitable 2 using Metasploit following repeatable methodology.',
      'Analyzed TCP/IP, DNS, and HTTP/HTTPS captures in Wireshark to surface Threat Detection indicators.',
    ],
    steps: [
      { phase: 'Recon', desc: 'Discovered active hosts and CIDR topology across the isolated lab range.' },
      { phase: 'Enum', desc: 'Enumerated open ports, versions, and scripts with Nmap.', cmd: 'nmap -sC -sV -O -p- 192.168.56.101' },
      { phase: 'Exploit', desc: 'Validated vulnerable services on Metasploitable 2 via Metasploit.' },
      { phase: 'Detection', desc: 'Correlated SYN scan bursts and cleartext payloads in Wireshark pcaps.' },
      { phase: 'Remediation', desc: 'Documented patching, disabling legacy services, firewalling, and segmentation.' },
    ],
  },
  {
    id: 'linux-soc',
    index: '03',
    tag: 'DEFENSIVE SOC',
    title: 'Linux Hardening & Defensive Labs',
    subtitle: 'Kali · Parrot OS · Ubuntu · Wazuh SIEM',
    year: 'LAB SERIES',
    image: './assets/soc-command-bg.png',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
    summary:
      'Isolated multi-OS blue-team lab combining Linux hardening fundamentals, Wazuh SIEM monitoring & alert triage, MITRE ATT&CK tactic mapping, and offline hash auditing.',
    targets: ['Ubuntu Lab Nodes', 'Linux Auth Logs'],
    tools: ['Wazuh SIEM', 'Kali Linux', 'Parrot OS', 'Ubuntu', 'Hashcat', 'John the Ripper'],
    highlights: [
      'Managed isolated VirtualBox/VMware labs using Linux CLI/Bash for admin and hardening baselines.',
      'Mapped lab recon, exploitation, and credential attacks to foundational MITRE ATT&CK tactics.',
      'Audited weak password hashes in offline lab exercises with Hashcat and John the Ripper.',
    ],
    steps: [
      { phase: 'Recon', desc: 'Audited running daemons, open local sockets, users, and permissions on Ubuntu.' },
      { phase: 'Enum', desc: 'Ingested auth and system logs into Wazuh SIEM for centralized lab visibility.' },
      { phase: 'Exploit', desc: 'Audited weak lab hashes safely offline.', cmd: 'john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt' },
      { phase: 'Detection', desc: 'Triaged Wazuh alerts and linked events to MITRE ATT&CK fundamentals.' },
      { phase: 'Remediation', desc: 'Hardened SSH, least-privilege access, firewall rules, and password policies.' },
    ],
  },
  {
    id: 'intentshield',
    index: '04',
    tag: 'HACKATHON BUILD',
    title: 'IntentShield',
    subtitle: 'Web3 & Cybersecurity Hackathon — Backend Co-Dev',
    year: 'BUILD',
    image: './assets/mono-hero-art.png',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
    summary:
      'Collaborative Web3 and cybersecurity hackathon project focused on protecting user transaction intent. Contributed as Backend Co-Developer handling API logic, validation, and Git workflows.',
    targets: ['IntentShield Backend APIs'],
    tools: ['Git', 'Linux CLI / Bash', 'HTTP/HTTPS', 'Security Monitoring'],
    highlights: [
      'Co-engineered backend validation paths with offensive abuse awareness.',
      'Collaborated rapidly using Git branching, clean commits, and peer debugging.',
      'Structured clear risk-state responses so deceptive intent signals surfaced immediately.',
    ],
    steps: [
      { phase: 'Recon', desc: 'Scoped scenarios where malformed payloads could mislead user intent.' },
      { phase: 'Enum', desc: 'Defined API boundaries, HTTP request schemas, and validation checkpoints.' },
      { phase: 'Exploit', desc: 'Stress-tested routes against edge-case inputs prior to hackathon demo.' },
      { phase: 'Detection', desc: 'Returned structured risk flags when anomalous request parameters appeared.' },
      { phase: 'Remediation', desc: 'Tightened server-side sanity checks and documented follow-up hardening.' },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01.',
    title: 'WEB APPLICATION VAPT',
    tools: ['Burp Suite', 'sqlmap', 'OWASP Top 10', 'CVE/CVSS'],
    paragraphs: [
      'Manual and automated web security assessments inside isolated Dockerized targets including OWASP Juice Shop, WebGoat, and DVWA.',
      'Focused on SQL Injection, XSS, IDOR, CSRF, and Broken Access Control—paired with clear reproduction steps, CVSS prioritization, and practical remediation guidance.',
    ],
  },
  {
    num: '02.',
    title: 'NETWORK PENTESTING',
    tools: ['Nmap', 'Metasploit', 'Metasploitable 2', 'Wireshark'],
    paragraphs: [
      'Systematic discovery, port scanning, and service enumeration across isolated VirtualBox and VMware cyber ranges using Nmap.',
      'Controlled exploit validation on Metasploitable 2 via Metasploit, cross-checked against live TCP/IP, DNS, and HTTP/HTTPS packet captures in Wireshark.',
    ],
  },
  {
    num: '03.',
    title: 'TIER-1 SOC TRIAGE',
    tools: ['Wazuh SIEM', 'Log Analysis', 'Alert Triage', 'MITRE ATT&CK'],
    paragraphs: [
      'Building disciplined defensive instincts through home-lab log monitoring, alert validation, incident scoping, and foundational MITRE ATT&CK tactic mapping.',
      'Bridging attacker knowledge with blue-team clarity to separate false positives from genuine threats quickly.',
    ],
  },
  {
    num: '04.',
    title: 'LINUX HARDENING & LABS',
    tools: ['Kali Linux', 'Parrot OS', 'Ubuntu', 'Hashcat', 'John the Ripper'],
    paragraphs: [
      'Hands-on system administration across Kali, Parrot OS, and Ubuntu with Bash/CLI workflows covering permissions, SSH hygiene, and service review.',
      'Offline credential auditing with Hashcat and John the Ripper to demonstrate weak-password risk and reinforce security policies.',
    ],
  },
  {
    num: '05.',
    title: 'CTF & DEFENDX LEADERSHIP',
    tools: ['DefendX CITNC', 'TryHackMe', 'InCTF', 'Git'],
    paragraphs: [
      'Founder & Lead of DefendX Technical & Cybersecurity Club at CIT North Campus (Nov 2025 – Present), driving peer learning, lab onboarding, and squad coordination.',
      'Active Jeopardy-style CTF player on TryHackMe and InCTF sharpening speed across recon, enumeration, web, and packet analysis.',
    ],
  },
  {
    num: '06.',
    title: 'CERTIFICATIONS & CREDENTIALS',
    tools: ['TryHackMe', 'DefendX', 'IntentShield', 'VTU'],
    paragraphs: [
      'TryHackMe Course Completion – Hands-on VAPT, SOC analysis, and network security labs',
      'DefendX Technical & Cybersecurity Club Founder – Nov 2025 – Present, CIT North Campus',
      'IntentShield Hackathon Participation – Web3 & cybersecurity backend development',
      'B.E. Cyber Security (Expected 2028) – VTU, Visvesvaraya Technological University',
    ],
  },
];

export const METHODOLOGY_STEPS = [
  {
    num: '01',
    title: 'RECON',
    subtitle: 'Surface & Asset Mapping',
    detail: 'Identify active hosts, routes, headers, cookies, and virtual network scope before touching a payload.',
    stepOffset: 'mt-28',
  },
  {
    num: '02',
    title: 'ENUM',
    subtitle: 'Services & Parameters',
    detail: 'Fingerprint ports with Nmap and proxy HTTP flows in Burp Suite to catalog entry points and roles.',
    stepOffset: 'mt-20',
  },
  {
    num: '03',
    title: 'EXPLOIT',
    subtitle: 'Controlled PoC Validation',
    detail: 'Verify OWASP Top 10 & legacy flaws cleanly in lab scope using manual payloads, sqlmap, or Metasploit.',
    stepOffset: 'mt-12',
  },
  {
    num: '04',
    title: 'DETECT & HARDEN',
    subtitle: 'Telemetry & Remediation',
    detail: 'Correlate pcaps in Wireshark, map MITRE ATT&CK basics, triage in Wazuh SIEM, and document fixes.',
    stepOffset: 'mt-4',
  },
];

export const TERMINAL_COMMANDS: Record<string, { lines: string[]; accent?: 'white' | 'crimson' | 'muted' }> = {
  help: {
    accent: 'white',
    lines: [
      'AVAILABLE COMMANDS:',
      '  whoami       → Operator profile & education',
      '  status       → Availability & role focus',
      '  skills       → Verified VAPT, SOC, Tools, Networking & OS',
      '  labs         → Case archive summary (01–04)',
      '  ctf          → DefendX leadership & TryHackMe/InCTF',
      '  contact      → Direct email, phone & links',
      '  sudo hire    → Execute clearance check',
      '  clear        → Clear terminal buffer',
    ],
  },
  whoami: {
    accent: 'white',
    lines: [
      'NAME      : Yashwanth Kumar S (LOKI // Imloki369)',
      'FOCUS     : Tier-1 SOC Analyst | VAPT | Junior Penetration Tester',
      'EDU       : B.E. CSE (Cyber Security), CIT North Campus (VTU, 2028)',
      'LOCATION  : Bengaluru, India',
      'CLUB      : Founder & Lead — DefendX (CITNC, Nov 2025 – Present)',
    ],
  },
  status: {
    accent: 'crimson',
    lines: [
      'STATUS    : OPEN TO INTERNSHIPS & ENTRY-LEVEL ROLES',
      'TRACKS    : TIER-1 SOC ANALYST / VAPT / JR. PENTESTER',
      'MODE      : HYBRID (BENGALURU) OR REMOTE',
    ],
  },
  skills: {
    accent: 'white',
    lines: [
      '[VAPT]  Recon, Scanning, Enum, VA, Pentesting, Exploitation, OWASP Top 10, CVE/CVSS',
      '[SOC]   Packet & Log Analysis, Alert/Incident Triage, Detection, Hardening, MITRE ATT&CK, Wazuh SIEM',
      '[TOOLS] Nmap · Burp Suite · sqlmap · Metasploit · Wireshark · Hashcat · John the Ripper',
      '[NET]   OSI Model · TCP/IP · Subnetting Basics · HTTP/HTTPS · DNS · Packet Inspection',
      '[OS]    Kali Linux · Parrot OS · Ubuntu · Windows 11 · Bash · Git · VirtualBox · VMware · Docker',
    ],
  },
  labs: {
    accent: 'white',
    lines: [
      '01  Web Application VAPT Labs (Burp Suite, sqlmap, Juice Shop, WebGoat, DVWA)',
      '02  Network Pentesting Labs (Nmap, Metasploit, Metasploitable 2, Wireshark)',
      '03  Linux Hardening & Defensive Labs (Kali, Parrot OS, Ubuntu, Wazuh SIEM)',
      '04  IntentShield — Web3/Cybersecurity Hackathon (Backend Co-Developer)',
    ],
  },
  ctf: {
    accent: 'white',
    lines: [
      'CLUB  : DefendX Technical & Cybersecurity Club (CITNC) — Founder & Lead',
      'CTF   : Jeopardy-style Player — TryHackMe & InCTF',
      'LINK  : https://tryhackme.com/p/yashwanthkumar067',
    ],
  },
  contact: {
    accent: 'crimson',
    lines: [
      'EMAIL     : yashwath.1aj24cy067.nc@cambridge.edu.in',
      'PHONE     : +91 9113995108',
      'LINKEDIN  : https://in.linkedin.com/in/yashwanthkumar-soc',
      'TRYHACKME : https://tryhackme.com/p/yashwanthkumar067',
    ],
  },
  'sudo hire': {
    accent: 'crimson',
    lines: [
      '[OK] Authorization verified.',
      'CHECKMATE — Candidate cleared for SOC / VAPT deployment.',
      'CONTACT -> yashwath.1aj24cy067.nc@cambridge.edu.in',
      'LINKEDIN -> https://in.linkedin.com/in/yashwanthkumar-soc',
    ],
  },
};
