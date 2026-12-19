import { OPERATOR } from '../data/portfolioData';

export function buildResumeHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${OPERATOR.name} — Resume</title>
<style>
  @page { margin: 0.48in; size: letter; }
  * { box-sizing: border-box; }
  body {
    font-family: Georgia, "Times New Roman", serif;
    color: #111827;
    max-width: 816px;
    margin: 28px auto;
    padding: 0 28px 36px;
    line-height: 1.38;
    background: #ffffff;
  }
  .toolbar { display: flex; justify-content: flex-end; margin-bottom: 16px; font-family: system-ui, sans-serif; }
  .toolbar button { border: 1px solid #0f172a; background: #0f172a; color: #fff; padding: 7px 14px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }
  @media print { .toolbar { display: none !important; } body { margin: 0; padding: 0; max-width: none; } }
  header { text-align: center; margin-bottom: 14px; }
  h1 { margin: 0; font-size: 27px; letter-spacing: 0.04em; font-variant: small-caps; }
  .role { font-size: 14px; font-weight: 700; margin: 4px 0 5px; }
  .contact { font-size: 11.5px; color: #1f2937; }
  .contact a { color: #111827; text-decoration: underline; }
  h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1.25px solid #111827; padding-bottom: 2px; margin: 14px 0 7px; }
  p, li { font-size: 11.4px; margin: 2px 0; }
  .row, .subrow { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 11.5px; }
  .subrow { font-style: italic; color: #1f2937; }
  ul { margin: 4px 0 8px; padding-left: 18px; }
  .item-title { font-size: 11.5px; margin: 7px 0 2px; }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">Print / Save as PDF</button></div>
  <header>
    <h1>${OPERATOR.name}</h1>
    <div class="role">${OPERATOR.roles}</div>
    <div class="contact">
      ${OPERATOR.location} &nbsp;|&nbsp; ${OPERATOR.phone} &nbsp;|&nbsp;
      <a href="mailto:${OPERATOR.email}">${OPERATOR.email}</a><br/>
      <a href="${OPERATOR.linkedin}">in.linkedin.com/in/yashwanthkumar-soc</a> &nbsp;|&nbsp;
      <a href="${OPERATOR.tryhackme}">tryhackme.com/p/yashwanthkumar067</a>
    </div>
  </header>

  <h2>Professional Summary</h2>
  <p>${OPERATOR.summary}</p>

  <h2>Education</h2>
  <div class="row"><strong>Cambridge Institute of Technology North Campus (VTU)</strong><span>${OPERATOR.location}</span></div>
  <div class="subrow"><span>B.E. in Computer Science &amp; Engineering (Cyber Security)</span><span>Expected 2028</span></div>

  <h2>Technical Skills</h2>
  <p><strong>Offensive Security &amp; VAPT:</strong> Reconnaissance, Scanning, Enumeration, Vulnerability Assessment, Penetration Testing, Exploitation, OWASP Top 10 (SQLi, XSS, IDOR, CSRF, Broken Access Control), Manual &amp; Automated Web/Network Testing, CVE/CVSS</p>
  <p><strong>Defensive Foundations (Lab-Level):</strong> Packet Analysis, Log Analysis, Alert Triage, Incident Triage, Threat Detection, Security Monitoring, Linux Hardening, MITRE ATT&amp;CK (Foundational), Wazuh SIEM</p>
  <p><strong>Security Tools:</strong> Nmap, Burp Suite, sqlmap, Metasploit, Wireshark, Hashcat, John the Ripper</p>
  <p><strong>Networking (Foundational):</strong> OSI Model, TCP/IP, Subnetting Basics, HTTP/HTTPS, DNS, Packet Inspection</p>
  <p><strong>Operating Systems &amp; Workflow:</strong> Kali Linux, Parrot OS, Ubuntu, Windows 11, Linux CLI/Bash, Git, VirtualBox, VMware, Docker</p>
  <p><strong>Practice Platforms:</strong> TryHackMe, OWASP Juice Shop, WebGoat, DVWA, Metasploitable 2, InCTF (Jeopardy-style CTF)</p>

  <h2>Hands-On Security Labs &amp; Projects</h2>
  <div class="item-title"><strong>Web Application VAPT Labs</strong> | <em>Burp Suite, sqlmap, OWASP Juice Shop, WebGoat, DVWA</em></div>
  <ul>
    <li>Performed manual and automated web application vulnerability assessments uncovering OWASP Top 10 weaknesses.</li>
    <li>Exploited SQL Injection, XSS, IDOR, CSRF, and Broken Access Control using manual payloads and sqlmap.</li>
    <li>Prioritized findings using CVE references and CVSS severity scoring within a structured VA workflow.</li>
  </ul>
  <div class="item-title"><strong>Network Pentesting Labs</strong> | <em>Nmap, Metasploit, Metasploitable 2, Wireshark</em></div>
  <ul>
    <li>Executed network reconnaissance and service enumeration using Nmap across isolated virtual labs.</li>
    <li>Exploited vulnerable services on Metasploitable 2 using Metasploit following repeatable methodology.</li>
    <li>Performed Packet Analysis in Wireshark on TCP/IP, DNS, and HTTP/HTTPS traffic to correlate indicators.</li>
  </ul>
  <div class="item-title"><strong>Linux Hardening &amp; Defensive Labs</strong> | <em>Kali Linux, Parrot OS, Ubuntu, Wazuh SIEM, VirtualBox, VMware</em></div>
  <ul>
    <li>Built isolated multi-OS lab ranges using Linux CLI/Bash for administration and hardening fundamentals.</li>
    <li>Mapped lab attacks to foundational MITRE ATT&amp;CK tactics and triaged alerts in Wazuh SIEM.</li>
    <li>Audited weak password hashes in labs using Hashcat and John the Ripper.</li>
  </ul>
  <div class="item-title"><strong>IntentShield</strong> | <em>Web3 &amp; Cybersecurity Hackathon Project — Backend Co-Developer</em></div>
  <ul>
    <li>Co-developed backend validation logic and security-first API flows using collaborative Git workflows.</li>
  </ul>

  <h2>Leadership &amp; CTF</h2>
  <div class="row"><strong>DefendX Technical &amp; Cybersecurity Club (CITNC)</strong><span>Nov 2025 – Present</span></div>
  <div class="subrow"><span>Founder &amp; Lead</span><span>${OPERATOR.location}</span></div>
  <ul>
    <li>Founded and lead DefendX, fostering peer learning across cybersecurity fundamentals, labs, and CTF teamwork.</li>
  </ul>
  <div class="row"><strong>Jeopardy-Style CTF Player</strong><span>TryHackMe · InCTF</span></div>
  <ul>
    <li>Compete on TryHackMe and InCTF applying Reconnaissance, Enumeration, and Exploitation skills.</li>
  </ul>
</body>
</html>`;
}

export function downloadResumeDossier() {
  const html = buildResumeHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Yashwanth_Kumar_S_Resume.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function openPrintableResume() {
  const win = window.open('', '_blank', 'width=900,height=780');
  if (!win) {
    downloadResumeDossier();
    return;
  }
  win.document.open();
  win.document.write(buildResumeHtml());
  win.document.close();
}
