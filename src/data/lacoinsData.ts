export type ServicePillar = 'it' | 'immigration';

export interface ServiceStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  pillar: ServicePillar;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  highlightBadge: string;
  heroOutcome: string;
  capabilities: {
    title: string;
    points: string[];
  }[];
  processSteps: ServiceStep[];
  advantages: string[];
  complianceOrRegions: string[];
  faqs: { q: string; a: string }[];
}

export const IMPACT_METRICS = [
  { value: '1,000+', label: 'Clients & Businesses Served', note: 'Across individuals, SMEs & enterprises' },
  { value: '4.9 / 5', label: 'Google Review Rating', note: 'From 90+ verified client reviews' },
  { value: '95%', label: 'Positive Client Feedback', note: 'High approval & retention outcomes' },
  { value: '< 2 min', label: '24/7/365 Help Desk SLA', note: 'Round-the-clock SOC & L1–L3 support' },
];

export const AUDIENCE_TRACKS = [
  {
    id: 'students',
    badge: 'Global Education',
    title: 'Students & Scholars',
    summary:
      'From university shortlisting and SOP drafting to embassy interview coaching, scholarship guidance, and post-arrival settlement.',
    outcomes: [
      'USA, UK, Canada, Australia, France & Germany study pathways',
      'SOP, reference letter & financial compliance verification',
      'Pre-departure housing, insurance, banking & part-time work prep',
    ],
    ctaLabel: 'Explore Student Visas',
    ctaHref: '/services/student-visa',
  },
  {
    id: 'professionals',
    badge: 'Careers & Residency',
    title: 'Skilled Professionals & Families',
    summary:
      'Structured Work Visa and Permanent Residency (PR) advisory built around your qualifications, employer sponsorship, and long-term settlement.',
    outcomes: [
      'Express Entry, Skilled Migration & PNP eligibility evaluations',
      'Employer sponsorship liaison & work authorization compliance',
      'Appeal & reapplication representation after prior refusals',
    ],
    ctaLabel: 'Explore PR & Work Visas',
    ctaHref: '/services/pr-visa',
  },
  {
    id: 'smes',
    badge: 'Growing Businesses',
    title: 'Startups & SMEs',
    summary:
      'Predictable IT operations without the overhead of a full internal department—from workstation maintenance to zero-downtime Microsoft 365.',
    outcomes: [
      'Preventive computer maintenance starting from €29.90 / workstation / mo',
      'Weekend & after-hours Exchange, OVH, Zimbra, or Google Workspace migration',
      'Co-managed IT delegation with a dedicated case manager',
    ],
    ctaLabel: 'Explore Managed IT',
    ctaHref: '/services/computer-maintenance',
  },
  {
    id: 'enterprises',
    badge: 'Cloud & Security',
    title: 'Mid-Market & Enterprises',
    summary:
      '24/7 Security Operations Center (SOC) protection, Microsoft Azure & Entra ID modernization, and multi-site compliance governance.',
    outcomes: [
      'Managed EDR/XDR, NGFW firewalls, IDS/IPS & penetration testing',
      'GDPR, ISO 27001, DORA & HIPAA compliance readiness',
      '99.9% uptime SLA with automated disaster recovery (PRA)',
    ],
    ctaLabel: 'Explore Cybersecurity & Azure',
    ctaHref: '/services/cybersecurity',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'student-visa',
    pillar: 'immigration',
    categoryLabel: 'Immigration & Visa',
    title: 'Student Visa & International Admissions',
    shortTitle: 'Student Visa',
    tagline: 'Your structured pathway to global universities and post-study careers.',
    summary:
      'End-to-end admissions counseling, SOP & financial documentation preparation, visa portal lodgment, mock embassy interviews, and post-arrival settlement support.',
    highlightBadge: 'USA · UK · Canada · Australia · France · Germany',
    heroOutcome: 'Holistic admission-to-arrival support with dedicated case management',
    capabilities: [
      {
        title: 'Course & University Selection',
        points: [
          'Academic profile, career aspiration, and budget alignment',
          'Shortlisting globally recognized institutions & post-study work options',
          'Comparison of tuition structures and scholarship opportunities',
        ],
      },
      {
        title: 'Application, SOP & Financial Docs',
        points: [
          'Step-by-step admission and visa form preparation',
          'Crafting Statements of Purpose (SOP) and reference letters',
          'Strict compliance audit of financial sponsorship & IELTS/TOEFL readiness',
        ],
      },
      {
        title: 'Visa Lodgment & Interview Coaching',
        points: [
          'Official portal filing and real-time embassy follow-up',
          'Mock visa interview coaching to build embassy confidence',
          'Legal & appeal consultation for previous refusals or reapplications',
        ],
      },
      {
        title: 'Pre-Departure & Settlement',
        points: [
          'Accommodation, student health insurance, and travel planning',
          'Cultural orientation, banking setup, and local registrations',
          'Part-time job, internship, and post-study PR transition guidance',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Academic & Eligibility Audit', detail: 'Evaluate grades, language scores (IELTS/TOEFL), finances, and target countries.' },
      { step: '02', title: 'University & SOP Crafting', detail: 'Shortlist programs, prepare admission dossiers, and polish SOPs and references.' },
      { step: '03', title: 'Visa Filing & Mock Interviews', detail: 'Submit compliant visa applications and run 1-on-1 embassy interview prep.' },
      { step: '04', title: 'Pre-Departure & Arrival Care', detail: 'Coordinate housing, banking, insurance, and alumni mentorship abroad.' },
    ],
    advantages: [
      'Comprehensive eligibility & financial readiness check',
      'Multi-country reach: USA, UK, Canada, Australia, France, Germany & more',
      'Parent & dependent visa coordination',
      'Long-term pathway planning toward work permits & PR',
    ],
    complianceOrRegions: ['USA (F-1)', 'UK (Student Route)', 'Canada (Study Permit)', 'Australia (Subclass 500)', 'France & Germany'],
    faqs: [
      {
        q: 'Do you help with both university admissions and the visa application?',
        a: 'Yes. We evaluate your academic goals and finances, shortlist matching universities, assist with admission forms and SOPs, and manage the entire visa filing through arrival.',
      },
      {
        q: 'Can you help if my previous student visa application was refused?',
        a: 'Yes. Our certified immigration specialists review refusal grounds, strengthen financial and academic documentation, and guide reapplications or appeals transparently.',
      },
    ],
  },
  {
    slug: 'work-visa',
    pillar: 'immigration',
    categoryLabel: 'Immigration & Visa',
    title: 'Work Visa & Employer Sponsorship',
    shortTitle: 'Work Visa',
    tagline: 'Navigate international work permits, employer sponsorship, and skilled mobility with confidence.',
    summary:
      'Profile evaluation for high-demand global industries, sponsorship coordination with prospective employers, and compliant work authorization filings.',
    highlightBadge: 'Skilled Talent · Tech · Healthcare · Trades',
    heroOutcome: 'Meticulous compliance built for high approval rates across borders',
    capabilities: [
      {
        title: 'Career & Visa Category Mapping',
        points: [
          'Skills and qualification analysis matched to eligible visa categories',
          'Guidance on demand-driven countries and shortage occupations',
          'Experience validation and credential documentation',
        ],
      },
      {
        title: 'Employer Sponsorship Liaison',
        points: [
          'Coordination with employers providing visa sponsorship & authorization',
          'Alignment with local labor market rules and employment laws',
          'Complete audit of contracts and official compliance filings',
        ],
      },
      {
        title: 'Transition to Long-Term Residency',
        points: [
          'Pathways from temporary work permits to Permanent Residency (PR)',
          'Family & dependent work/residence coordination',
          'Cultural, workplace, and legal orientation in your host country',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Skills & Market Assessment', detail: 'Match your occupation and credentials to high-demand work visa routes.' },
      { step: '02', title: 'Employer & Credential Validation', detail: 'Prepare verified experience records and coordinate sponsor paperwork.' },
      { step: '03', title: 'Work Permit Filing', detail: 'Audit every legal form against host-country employment regulations.' },
      { step: '04', title: 'Relocation & PR Planning', detail: 'Onboard smoothly and map your transition to long-term residency.' },
    ],
    advantages: [
      'Tailored strategies for software, engineering, healthcare & skilled trades',
      'Zero guesswork on employer sponsorship compliance',
      'Dedicated case manager from assessment through arrival',
    ],
    complianceOrRegions: ['France & EU Work Permits', 'North America', 'UK Skilled Worker', 'Australia & APAC'],
    faqs: [
      {
        q: 'Do you assist both applicants and sponsoring employers?',
        a: 'Yes. We guide professionals on documentation and credential validation while liaising with sponsoring employers so filings meet local labor and immigration laws.',
      },
      {
        q: 'Can a temporary work visa lead to Permanent Residency?',
        a: 'In many jurisdictions, yes. We structure your work permit timeline early so you meet residency, tax, and language milestones for PR.',
      },
    ],
  },
  {
    slug: 'pr-visa',
    pillar: 'immigration',
    categoryLabel: 'Immigration & Visa',
    title: 'Permanent Residency (PR) Visa Advisory',
    shortTitle: 'PR Visa',
    tagline: 'Transparent, step-by-step guidance from initial eligibility check to permanent settlement.',
    summary:
      'Points and profile evaluation for Express Entry, Skilled Migration, and PNP programs—backed by precise documentation, portal lodgment, appeals support, and settlement care.',
    highlightBadge: 'Express Entry · PNP · Skilled Migration',
    heroOutcome: 'Single dedicated case manager with real-time application updates',
    capabilities: [
      {
        title: 'Eligibility & Points Evaluation',
        points: [
          'Detailed audit of education, work history, and language test scores',
          'Program matching across Express Entry, Skilled Migration, and PNP',
          'Realistic timelines with zero hidden costs or false promises',
        ],
      },
      {
        title: 'Dossier Preparation & Lodgment',
        points: [
          'Preparation of official forms, Statements of Purpose, and reference letters',
          'Submission through official government immigration portals',
          'Ongoing tracking and responses to authority information requests',
        ],
      },
      {
        title: 'Settlement, Career & Appeals',
        points: [
          'Resume alignment, employer outreach, housing & healthcare orientation',
          'Legal and appeal advisory for prior visa refusals',
          'Family PR and dependent coordination',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Comprehensive PR Audit', detail: 'Score education, experience, and language credentials across eligible PR streams.' },
      { step: '02', title: 'Document & Legal Verification', detail: 'Compile verified employment letters, police clearances, and SOPs with zero errors.' },
      { step: '03', title: 'Portal Lodgment & Tracking', detail: 'File through official portals and manage every immigration authority query.' },
      { step: '04', title: 'Approval & Settlement Support', detail: 'Assist with job search readiness, healthcare registration, and housing.' },
    ],
    advantages: [
      'No hidden fees—clear milestone transparency from day one',
      'Up-to-date tracking of changing PR policy rules and draws',
      'Global partnerships with certified immigration specialists',
    ],
    complianceOrRegions: ['Canada Express Entry & PNP', 'Australia Skilled Migration', 'European Residency', 'Family Sponsorship'],
    faqs: [
      {
        q: 'How do I know which PR program fits my profile?',
        a: 'We start with an eligibility audit reviewing your degrees, years of skilled work, age, and language scores to recommend the highest-probability PR stream.',
      },
      {
        q: 'What happens after my PR application is submitted?',
        a: 'Your dedicated case manager monitors portal updates continuously, handles any additional document requests, and prepares your post-arrival settlement plan.',
      },
    ],
  },
  {
    slug: 'cybersecurity',
    pillar: 'it',
    categoryLabel: 'IT & Cloud Solutions',
    title: 'Cybersecurity & 24/7 SOC Protection',
    shortTitle: 'Cybersecurity',
    tagline: 'Continuous threat detection, NGFW defense, and regulatory compliance operated 24/7.',
    summary:
      'Protect networks, endpoints, and critical data against ransomware, phishing, and intrusions with a 24/7 Security Operations Center (SOC), Managed EDR/XDR, penetration testing, and compliance governance.',
    highlightBadge: '24/7 SOC · GDPR · ISO 27001 · DORA',
    heroOutcome: 'Free initial security audit to uncover hidden vulnerabilities fast',
    capabilities: [
      {
        title: 'Security Assessment & Penetration Testing',
        points: [
          'Infrastructure vulnerability audits to uncover ransomware & exfiltration risks',
          'Scheduled penetration tests and compromised-credential alerts',
          'Actionable remediation roadmap tailored to your environment',
        ],
      },
      {
        title: 'Next-Gen Firewalls & Managed EDR/XDR',
        points: [
          'Deployment of NGFW and Intrusion Detection/Prevention (IDS/IPS)',
          'Defense against DDoS, phishing, exploit attempts & lateral movement',
          'Endpoint Detection & Response across hybrid and remote fleets',
        ],
      },
      {
        title: '24/7/365 SOC Monitoring & Compliance',
        points: [
          'Behavioral threat detection and rapid incident neutralization',
          'Continuous business continuity even during major security events',
          'Compliance alignment with GDPR, ISO 27001, and DORA standards',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Free Security Audit', detail: 'Inspect networks, endpoints, and identity controls for exposure and misconfigurations.' },
      { step: '02', title: 'Hardening & NGFW Rollout', detail: 'Deploy firewalls, IDS/IPS, MFA, and Managed EDR/XDR policies.' },
      { step: '03', title: '24/7 SOC Onboarding', detail: 'Connect telemetry to certified analysts for behavioral monitoring 365 days a year.' },
      { step: '04', title: 'Compliance & Pen-Testing', detail: 'Run recurring penetration tests and maintain GDPR / ISO 27001 / DORA evidence.' },
    ],
    advantages: [
      'Free initial environment audit before commitment',
      '24/7/365 Security Operations Center staffed by certified analysts',
      'Protects customer records, financial systems, and intellectual property',
    ],
    complianceOrRegions: ['GDPR', 'ISO 27001', 'DORA', 'Zero-Trust Identity'],
    faqs: [
      {
        q: 'What does your free cybersecurity audit include?',
        a: 'We assess your networks, endpoints, identity configuration, and firewall posture to identify hidden vulnerabilities and deliver concrete remediation priorities.',
      },
      {
        q: 'Which compliance frameworks do you support?',
        a: 'Our security architecture and documentation directly support GDPR, ISO 27001, and DORA requirements for SMEs and enterprises.',
      },
    ],
  },
  {
    slug: 'microsoft-azure',
    pillar: 'it',
    categoryLabel: 'IT & Cloud Solutions',
    title: 'Microsoft Azure & Entra ID Solutions',
    shortTitle: 'Microsoft Azure',
    tagline: 'Scalable, compliant cloud infrastructure and identity management engineered by certified specialists.',
    summary:
      'Migrate workloads, deploy virtual desktops, unify identity with Microsoft Entra ID (Azure AD), automate backups, and unlock Power BI & Azure AI insights with 24/7 cloud operations.',
    highlightBadge: 'Microsoft Certified Partner · Entra ID',
    heroOutcome: 'High-availability cloud architecture with SSO, MFA, and cost tuning',
    capabilities: [
      {
        title: 'Azure Migration & Virtualization',
        points: [
          'Low-downtime migration of apps, databases, and on-prem workloads',
          'Virtual servers and desktops scaled on pay-as-you-use economics',
          'Site-to-site VPN tunnels for secure hybrid connectivity',
        ],
      },
      {
        title: 'Entra ID Security & Compliance',
        points: [
          'Centralized identity governance with Microsoft Entra ID, SSO & MFA',
          'End-to-end encryption and proactive cloud threat monitoring',
          'Aligned with ISO, SOC, HIPAA, and GDPR standards',
        ],
      },
      {
        title: 'Backup, Disaster Recovery & AI Analytics',
        points: [
          'Geo-redundant automated cloud backups and flexible point-in-time restore',
          'Serverless file storage with centralized access control',
          'Integrated Power BI dashboards, Azure AI, and IoT Hub enablement',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Cloud Readiness & Cost Audit', detail: 'Map on-premise servers, licensing, and latency needs into an Azure blueprint.' },
      { step: '02', title: 'Entra ID & Network Foundation', detail: 'Establish site-to-site VPNs, SSO/MFA policies, and security baselines.' },
      { step: '03', title: 'Workload & Storage Migration', detail: 'Move apps, VMs, and file shares with automated redundancy and zero data loss.' },
      { step: '04', title: '24/7 FinOps & Monitoring', detail: 'Continuously tune performance, right-size spend, and verify disaster recovery.' },
    ],
    advantages: [
      'Microsoft-backed high-availability SLAs',
      'Seamless hybrid and remote workforce enablement',
      'Customizable pricing & continuous FinOps cost monitoring',
    ],
    complianceOrRegions: ['ISO', 'SOC', 'HIPAA', 'GDPR'],
    faqs: [
      {
        q: 'Can you support hybrid setups linking our office servers to Azure?',
        a: 'Yes. We configure encrypted site-to-site VPN tunnels and Microsoft Entra ID so on-premise and cloud resources operate under one unified identity policy.',
      },
      {
        q: 'How do you prevent runaway Azure cloud bills?',
        a: 'Our managed Azure service includes continuous cost monitoring, pay-as-you-use right-sizing, and automated shutdown schedules for non-production workloads.',
      },
    ],
  },
  {
    slug: 'office-365-migration',
    pillar: 'it',
    categoryLabel: 'IT & Cloud Solutions',
    title: 'Microsoft 365 (Office 365) Migration',
    shortTitle: 'Office 365 Migration',
    tagline: 'Zero-data-loss migration from Exchange, OVH, Zimbra, or Google Workspace—scheduled after hours.',
    summary:
      'A controlled 6-step transition to Exchange Online, Microsoft Teams, and SharePoint executed over nights and weekends so your staff experiences zero workday disruption.',
    highlightBadge: '6-Step Controlled Migration · Zero Data Loss',
    heroOutcome: 'Most company migrations completed within days over nights & weekends',
    capabilities: [
      {
        title: 'Multi-Source Platform Expertise',
        points: [
          'Migrations from Local Exchange, OVH, Zimbra, or Google Workspace',
          'Hybrid, direct failover, or full-cloud cutover strategies',
          'Complete transfer of mailboxes, calendars, contacts, and PST archives',
        ],
      },
      {
        title: 'Security & Entra ID Integration',
        points: [
          'Centralized user accounts, RBAC permissions, and MFA enforcement',
          'Multi-layered encryption and Microsoft Defender threat protection',
          'Automated cloud backup policies beyond default retention',
        ],
      },
      {
        title: 'Change Management & Team Training',
        points: [
          'Workstation configuration for Outlook and Microsoft 365 apps',
          'Hands-on training sessions for Teams and SharePoint co-editing',
          'User guides and dedicated post-migration help desk support',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Audit & Planning', detail: 'Inspect Local Exchange, OVH, Zimbra, or Google Workspace and choose hybrid or direct cutover.' },
      { step: '02', title: 'Configuration', detail: 'Provision user accounts, permissions, and Azure AD / Entra ID security controls.' },
      { step: '03', title: 'Data Prep & Migration', detail: 'Migrate mailboxes, calendars, contacts, and PSTs in validated batches with zero data loss.' },
      { step: '04', title: 'Deployment & Training', detail: 'Configure Outlook on workstations and train teams on Teams and SharePoint.' },
      { step: '05', title: 'Change Management', detail: 'Deliver rollout communication, user guides, and responsive day-one support.' },
      { step: '06', title: 'Monitoring & Optimization', detail: 'Maintain continuous Admin Center health checks, backups, and security tuning.' },
    ],
    advantages: [
      'Executed outside business hours (nights & weekends)',
      'Real-time document collaboration without duplicate version conflicts',
      'Flexible user licensing that scales as your team grows',
    ],
    complianceOrRegions: ['Local Exchange', 'OVH', 'Zimbra', 'Google Workspace'],
    faqs: [
      {
        q: 'How long does a Microsoft 365 migration take?',
        a: 'Most migrations finish within a few days depending on mailbox volume and user count. Cutovers are scheduled at night or over weekends to avoid downtime.',
      },
      {
        q: 'Is our email and file data safe during the transfer?',
        a: 'Yes. We use validated batch migration tooling under strict encryption and data-integrity checks so mailboxes, calendars, and PSTs transfer intact.',
      },
      {
        q: 'What makes Microsoft 365 safer than an on-premise mail server?',
        a: 'Microsoft 365 layers encryption, MFA, and advanced threat protection with our continuous Admin Center monitoring and automated backups.',
      },
    ],
  },
  {
    slug: 'outsourcing',
    pillar: 'it',
    categoryLabel: 'IT & Cloud Solutions',
    title: 'IT Outsourcing & Co-Managed Staff Delegation',
    shortTitle: 'IT Outsourcing',
    tagline: 'Full or co-managed IT engineering with < 2 min call response and 99.9% uptime SLA.',
    summary:
      'Blend our certified local technicians, system administrators, security analysts, and project coordinators with your internal team—or delegate end-to-end IT operations completely.',
    highlightBadge: '99.9% Uptime · < 2 Min Call Pickup · L1–L3',
    heroOutcome: 'Multidisciplinary team with guaranteed SLAs and disaster recovery (PRA)',
    capabilities: [
      {
        title: 'Infrastructure & Patch Management',
        points: [
          'Full administration of servers, workstations, and network hardware',
          'Centralized OS updates, patching, and configuration governance',
          '24/7 predictive alerts and automated self-healing checks',
        ],
      },
      {
        title: 'L1–L3 Help Desk & Rapid Support',
        points: [
          'Calls answered in under 2 minutes with rapid ticket resolution',
          'Both remote troubleshooting and on-site technician dispatch',
          'Co-managed delegation blending seamlessly with internal IT staff',
        ],
      },
      {
        title: 'Security & Business Continuity (PRA)',
        points: [
          'Integrated EDR/XDR, next-gen firewalls, and GDPR compliance',
          '99.9% uptime commitment backed by Disaster Recovery Plans (PRA)',
          'Flexible packages tailored for startups, SMEs & multi-site enterprises',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Infrastructure Discovery', detail: 'Document servers, endpoints, SaaS apps, and current incident bottlenecks.' },
      { step: '02', title: 'Delegation Model Design', detail: 'Choose full IT outsourcing or co-managed staff augmentation with clear SLAs.' },
      { step: '03', title: '24/7 Monitoring & Help Desk Live', detail: 'Onboard L1–L3 engineers, project coordinator, and predictive alerting.' },
      { step: '04', title: 'Quarterly Optimization Reviews', detail: 'Review ticket trends, security posture, and automation savings.' },
    ],
    advantages: [
      'Dedicated local technicians, sysadmins, security analysts & project coordinators',
      'Calls answered in under 2 minutes',
      '99.9% uptime SLA with tested disaster recovery',
    ],
    complianceOrRegions: ['L1–L3 Help Desk', 'Co-Managed IT', '99.9% Uptime SLA', 'Disaster Recovery (PRA)'],
    faqs: [
      {
        q: 'Can we keep our internal IT lead and use Lacoins for co-managed support?',
        a: 'Yes. Our co-managed staff delegation model pairs your internal team with our sysadmins, security analysts, and L1–L3 help desk engineers.',
      },
      {
        q: 'How fast is your help desk response?',
        a: 'Phone support is answered in under 2 minutes with 24/7/365 coverage and clear escalation paths from L1 through L3 engineering.',
      },
    ],
  },
  {
    slug: 'computer-maintenance',
    pillar: 'it',
    categoryLabel: 'IT & Cloud Solutions',
    title: 'Computer Maintenance & Fleet Care',
    shortTitle: 'Computer Maintenance',
    tagline: 'Proactive endpoint care, rapid remote & on-site repair, and cloud backup from €29.90/workstation/mo.',
    summary:
      'Keep every workstation, server, and network link healthy, patched, and protected from malware—combining preventive monitoring with 24/7 rapid curative intervention.',
    highlightBadge: 'From €29.90 / workstation / mo',
    heroOutcome: 'Prevent downtime before it disrupts your team—zero hidden fees',
    capabilities: [
      {
        title: 'Preventive Monitoring & Patching',
        points: [
          'Continuous health monitoring of servers, networks, and employee devices',
          'Scheduled OS updates and security patches to close vulnerabilities',
          'Early detection of failing drives, thermal issues, or bottlenecks',
        ],
      },
      {
        title: 'Curative Maintenance & 24/7 Dispatch',
        points: [
          'Immediate remote troubleshooting for urgent user incidents',
          'On-site technician intervention when hardware repair is required',
          'Single dedicated case manager with real-time task status updates',
        ],
      },
      {
        title: 'Backup, VPN & Cloud Integration',
        points: [
          'Automated backups and anti-malware / ransomware defense',
          'Secure VPN, firewall, and encrypted communications for hybrid staff',
          'Hardware and software upgrade planning aligned to your budget',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Fleet & Endpoint Audit', detail: 'Inventory workstations, laptops, servers, and current failure points.' },
      { step: '02', title: 'Agent & Backup Deployment', detail: 'Install monitoring, automated patching, malware defense, and cloud backups.' },
      { step: '03', title: '24/7 Preventive & Curative Care', detail: 'Resolve alerts proactively and provide instant remote or on-site fixes.' },
      { step: '04', title: 'Lifecycle & Upgrade Advisory', detail: 'Optimize hardware refresh cycles to eliminate surprise replacement costs.' },
    ],
    advantages: [
      'Transparent pricing starting at €29.90 per workstation/month',
      '24/7 remote troubleshooting plus on-site technician coverage',
      'Seamless integration with Microsoft 365 and Azure',
    ],
    complianceOrRegions: ['Windows & macOS Fleets', 'Remote & Hybrid Teams', '24/7 Remote + On-Site'],
    faqs: [
      {
        q: 'What is included in the €29.90/workstation/month plan?',
        a: 'Continuous device monitoring, security patching, preventive health checks, malware protection, and rapid remote troubleshooting with no hidden fees.',
      },
      {
        q: 'Do you support hybrid or fully remote employees?',
        a: 'Yes. We provision encrypted VPNs, remote patch management, and instant remote help desk support wherever your staff works.',
      },
    ],
  },
  {
    slug: 'it-consulting',
    pillar: 'it',
    categoryLabel: 'IT & Cloud Solutions',
    title: 'Strategic IT Consulting & Digital Transformation',
    shortTitle: 'IT Consulting',
    tagline: 'Data-driven IT roadmaps, license optimization, automation, and compliance governance.',
    summary:
      'Align technology investments with measurable business growth—combining comprehensive infrastructure audits, AI & RPA automation roadmaps, vendor optimization, and regulatory governance.',
    highlightBadge: 'IT Audits · AI & Automation · Governance',
    heroOutcome: 'Turn fragmented tools into a resilient, scalable digital foundation',
    capabilities: [
      {
        title: 'Comprehensive IT & Architecture Audits',
        points: [
          'Deep-dive audit of systems, networks, bottlenecks, and hidden risks',
          'Strategic consulting to eliminate resource drains and fund high-ROI tech',
          'Vendor contract, software licensing, and SaaS spend optimization',
        ],
      },
      {
        title: 'Digital Transformation & Automation',
        points: [
          'Roadmaps from legacy on-prem systems to modern cloud architectures',
          'Pragmatic adoption of AI, RPA, and workflow automation',
          'Employee training and change management for smooth adoption',
        ],
      },
      {
        title: 'Risk, Continuity & Market Readiness',
        points: [
          'Governance aligned to GDPR, ISO, and HIPAA standards',
          'Business continuity planning and disaster recovery architecture',
          'Digital workplace enablement for distributed global teams',
        ],
      },
    ],
    processSteps: [
      { step: '01', title: 'Ecosystem Assessment', detail: 'Audit current infrastructure, SaaS licenses, security gaps, and business KPIs.' },
      { step: '02', title: 'Transformation Blueprint', detail: 'Deliver a prioritized roadmap covering cloud, automation, and risk reduction.' },
      { step: '03', title: 'Guided Execution & Training', detail: 'Coordinate vendors, modernize systems, and upskill your workforce.' },
      { step: '04', title: 'Continuous Advisory', detail: 'Measure ROI and adapt architecture as your market and headcount scale.' },
    ],
    advantages: [
      'Vendor-neutral recommendations focused on ROI and scalability',
      'Blends strategic consulting, employee training, and compliance',
      'Supports startups, SMEs, and multi-site enterprises',
    ],
    complianceOrRegions: ['GDPR / ISO / HIPAA', 'Cloud & Hybrid Strategy', 'AI & RPA Automation'],
    faqs: [
      {
        q: 'How is IT Consulting different from Managed IT Outsourcing?',
        a: 'IT Consulting focuses on architecture audits, digital transformation roadmaps, license optimization, and governance—while Outsourcing runs your day-to-day help desk and infrastructure.',
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya K.',
    category: 'Student Visa',
    quote:
      'Lacoins helped me get my student visa approved quickly. Their team explained every step and made the process stress-free.',
    rating: 5,
  },
  {
    name: 'Michael S.',
    category: 'Permanent Residency',
    quote:
      'I was struggling with my permanent residency application. Thanks to Lacoins, everything went smoothly and I got approval faster than expected.',
    rating: 5,
  },
  {
    name: 'Rajesh P.',
    category: 'IT & Cloud',
    quote:
      'Lacoins transformed our IT infrastructure. Their cloud and cybersecurity solutions improved efficiency and security for our business.',
    rating: 5,
  },
  {
    name: 'Miyak',
    category: 'Student Visa',
    quote:
      'Lacoins made my student visa process stress-free. They explained everything clearly and guided me step by step. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Veronica Rami',
    category: 'IT Infrastructure',
    quote:
      'The team at Lacoins is responsive, knowledgeable, and solution-oriented. Our business IT infrastructure is much stronger now.',
    rating: 5,
  },
  {
    name: 'Michael R.',
    category: 'Dual Advisory',
    quote:
      'From visa application to IT solutions, Lacoins has exceeded my expectations. I feel confident recommending them to everyone.',
    rating: 5,
  },
];

export const TEAM_ROLES = [
  {
    role: 'Certified Immigration Specialists',
    pillar: 'Immigration & Visa',
    summary:
      'Lead eligibility assessments, country-specific policy tracking, embassy appeals, and compliant student, work, and PR filings.',
  },
  {
    role: 'Dedicated Case Managers',
    pillar: 'Client Delivery',
    summary:
      'Serve as your single point of contact—delivering real-time status updates, document checklists, and timeline clarity.',
  },
  {
    role: '24/7 SOC Security Analysts',
    pillar: 'Cybersecurity',
    summary:
      'Monitor networks and endpoints round-the-clock with EDR/XDR, NGFW, and behavioral threat detection to neutralize incidents.',
  },
  {
    role: 'Cloud & Entra ID Architects',
    pillar: 'Microsoft Cloud',
    summary:
      'Design and execute zero-downtime Microsoft 365 migrations, Azure virtualization, SSO/MFA governance, and automated backups.',
  },
  {
    role: 'System Administrators & Local Technicians',
    pillar: 'Managed IT',
    summary:
      'Provide <2-minute help desk response, preventive server & workstation care, and rapid remote or on-site troubleshooting.',
  },
  {
    role: 'IT Advisors & Project Coordinators',
    pillar: 'Strategy & Execution',
    summary:
      'Conduct digital transformation audits, optimize licensing and vendor spend, and coordinate seamless multi-team rollouts.',
  },
];

export const OFFICES = [
  {
    country: 'France',
    city: 'Paris Metro (Drancy)',
    address: '7 rue Du Noyer Bondon, 93700',
    phone: '+33 74 54 75 831',
    email: 'contact@lacoins.fr',
    focus: 'European Client Advisory, IT Operations & Managed Services',
  },
  {
    country: 'India',
    city: 'Khammam, Telangana',
    address: '7-6-10/1 Cheruvu Bazar, Khammam, Telangana 507003',
    phone: '+33 69 55 23 754',
    email: 'info@lacoins.org',
    focus: 'Global Immigration Counseling, 24/7 Support & Engineering Delivery',
  },
];

export const CONTACT_CHANNELS = [
  {
    title: 'Customer Service & General',
    phone: '+33 74 54 75 831',
    email: 'contact@lacoins.fr',
    note: 'Visa inquiries, consultations & partnership requests',
  },
  {
    title: 'IT Support & Cloud Desk',
    phone: '+33 69 55 23 754',
    email: 'info@lacoins.org',
    note: 'Microsoft Azure, Office 365 & infrastructure support',
  },
  {
    title: '24/7/365 Emergency Help Desk',
    phone: '+33 69 55 23 754',
    email: 'info@lacoins.fr',
    note: 'Round-the-clock SOC alerts & urgent IT incidents',
  },
];

export const INSIGHTS = [
  {
    id: 'study-abroad-playbook',
    category: 'Immigration & Visa',
    readTime: '5 min read',
    title: 'Study Abroad & Student Visa Readiness: Scholarships, SOPs & Embassy Prep',
    excerpt:
      'How to align academic course selection, financial proof, language scores, and mock interview preparation across the USA, UK, Canada, Australia, France, and Germany.',
    takeaways: [
      'Audit academic eligibility and post-study work pathways before shortlisting universities.',
      'Back every Statement of Purpose with clear financial sponsorship documentation.',
      'Rehearse embassy interviews to answer funding and return-intent questions concisely.',
    ],
  },
  {
    id: 'pr-eligibility-timelines',
    category: 'Permanent Residency',
    readTime: '6 min read',
    title: 'PR Eligibility & Timelines: Navigating Express Entry, PNP & Family Sponsorship',
    excerpt:
      'Understanding points criteria, employer validation, and clean dossier submission to avoid avoidable processing delays or refusals.',
    takeaways: [
      'Validate degrees, work reference letters, and language test scores early.',
      'Compare federal Express Entry draws with provincial nomination (PNP) opportunities.',
      'Plan post-arrival settlement—housing, healthcare, and job-market readiness—before landing.',
    ],
  },
  {
    id: 'm365-zero-downtime',
    category: 'Cloud & IT',
    readTime: '4 min read',
    title: 'Zero-Downtime Microsoft 365 Migration from Exchange, Zimbra, or Google Workspace',
    excerpt:
      'Why scheduling batch migrations outside business hours and coupling them with Entra ID SSO/MFA keeps staff productive from Monday morning.',
    takeaways: [
      'Run a pre-migration audit of mailbox sizes, PST archives, and legacy permissions.',
      'Execute validated batch transfers over nights and weekends to eliminate downtime.',
      'Follow cutover with Teams & SharePoint training so adoption sticks immediately.',
    ],
  },
  {
    id: 'cybersecurity-sme-checklist',
    category: 'Cybersecurity',
    readTime: '5 min read',
    title: 'Cybersecurity Essentials for Modern Teams: EDR, NGFW & GDPR/DORA Readiness',
    excerpt:
      'Practical steps to harden remote endpoints, deploy next-generation firewalls, and establish 24/7 SOC behavioral monitoring.',
    takeaways: [
      'Start with a vulnerability assessment to locate exposed credentials and unpatched servers.',
      'Pair Managed EDR/XDR with Multi-Factor Authentication across every cloud app.',
      'Maintain tested offline/cloud backups (PRA) to guarantee continuity against ransomware.',
    ],
  },
  {
    id: 'international-profile-networking',
    category: 'Global Mobility',
    readTime: '4 min read',
    title: 'Building a Strong International Profile & Navigating Changing Visa Rules',
    excerpt:
      'How skilled professionals position credentials for sponsor-backed work permits and adapt smoothly to evolving country immigration policies.',
    takeaways: [
      'Track shortage-occupation lists in target economies before submitting applications.',
      'Maintain clean, verifiable employment letters matching official NOC/occupation codes.',
      'Work with specialists who monitor real-time policy shifts across jurisdictions.',
    ],
  },
  {
    id: 'tech-trends-cloud-finops',
    category: 'IT Consulting',
    readTime: '5 min read',
    title: 'Digital Transformation Audits: Eliminating Tool Sprawl & Optimizing Cloud Spend',
    excerpt:
      'Turning fragmented servers and overlapping SaaS licenses into a streamlined Microsoft Azure and co-managed IT operating model.',
    takeaways: [
      'Audit software licenses and underutilized infrastructure before buying new tools.',
      'Adopt pay-as-you-use virtualization and automated patching across hybrid teams.',
      'Use co-managed IT delegation to offload L1–L3 tickets while keeping strategic control.',
    ],
  },
];

export const HOME_FAQS = [
  {
    q: 'Why does Lacoins offer both Immigration & Visa services and IT & Cloud Consulting?',
    a: 'Both individuals relocating globally and businesses scaling across borders rely on compliant processes, secure infrastructure, and trustworthy execution. Our specialized divisions operate independently with certified domain experts while sharing one client-first delivery standard.',
  },
  {
    q: 'Where are Lacoins offices located, and do you work with clients internationally?',
    a: 'We operate offices in France (7 rue Du Noyer Bondon, 93700) and India (7-6-10/1 Cheruvu Bazar, Khammam, Telangana 507003), supporting students, professionals, and businesses worldwide with 24/7/365 IT help desk coverage.',
  },
  {
    q: 'How much do your IT maintenance or consulting services cost?',
    a: 'Computer Maintenance plans start transparently from €29.90 per workstation per month with no hidden fees. Cloud migrations, Azure architecture, cybersecurity audits, and visa packages are scoped upfront with clear milestone pricing—and initial security or eligibility consultations are free.',
  },
  {
    q: 'Will migrating to Microsoft 365 disrupt our daily business operations?',
    a: 'No. We schedule Microsoft 365 cutovers outside regular business hours (nights and weekends) using validated batch migrations so your team logs into Outlook, Teams, and SharePoint smoothly with zero data loss.',
  },
  {
    q: 'Which countries do you support for Student, Work, and PR visas?',
    a: 'Our immigration specialists guide clients for top destinations including the USA, UK, Canada, Australia, France, Germany, and broader European pathways—covering admissions, work permits, Express Entry, PNP, and refusal appeals.',
  },
];
