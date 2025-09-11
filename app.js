// Enhanced Zero Trust Assessment Application with all requested features
// Complete Assessment Data with all 82 questions

const assessmentData = {
  "pillars": {
    "Identity": {
      "weight": 0.20,
      "icon": "🔐",
      "description": "Identity verification, access management, and privileged access controls",
      "mandatory": false,
      "questionCount": 10,
      "questions": [
        {
          "id": "identity_1",
          "question": "Do you have a centralized identity directory that synchronizes with all identity sources?",
          "description": "Unified identity management across cloud and on-premises environments eliminates silos and enables consistent policy enforcement across all systems.",
          "examples": ["Active Directory with cloud sync", "Okta Universal Directory", "Ping Identity Platform", "Google Workspace Directory"],
          "category": "Identity Infrastructure"
        },
        {
          "id": "identity_2",
          "question": "Is your identity provider integrated with all business applications?",
          "description": "Complete integration enables uniform access policies and single sign-on across your entire application portfolio including legacy systems.",
          "examples": ["SAML/OIDC integration", "Application proxy solutions", "Legacy connector tools", "API-based integration"],
          "category": "Application Integration"
        },
        {
          "id": "identity_3",
          "question": "Are comprehensive conditional access policies implemented?",
          "description": "Risk-based access controls that evaluate user, device, location, and application context before granting access to resources.",
          "examples": ["Location-based access rules", "Device compliance requirements", "Risk-based authentication triggers", "Time-based access controls"],
          "category": "Conditional Access"
        },
        {
          "id": "identity_4",
          "question": "Is Multi-Factor Authentication (MFA) enforced for all user accounts?",
          "description": "MFA significantly reduces account compromise risk by requiring multiple authentication factors beyond passwords.",
          "examples": ["Authenticator apps (Microsoft/Google)", "Hardware security keys", "Biometric authentication", "SMS/voice verification"],
          "category": "Multi-Factor Authentication"
        },
        {
          "id": "identity_5",
          "question": "Are passwordless authentication methods deployed?",
          "description": "Passwordless authentication eliminates password-related vulnerabilities while improving user experience and security.",
          "examples": ["FIDO2 security keys", "Windows Hello for Business", "Certificate-based authentication", "Biometric login systems"],
          "category": "Passwordless Authentication"
        },
        {
          "id": "identity_6",
          "question": "Is risk-based authentication implemented using behavioral analytics?",
          "description": "Adaptive authentication that adjusts security requirements based on real-time risk assessment of user behavior patterns.",
          "examples": ["Impossible travel detection", "Device fingerprinting", "Login pattern analysis", "Behavioral anomaly detection"],
          "category": "Risk-Based Authentication"
        },
        {
          "id": "identity_7",
          "question": "Is Privileged Access Management (PAM) implemented for administrative accounts?",
          "description": "PAM solutions secure, control, and monitor privileged account access with session recording and approval workflows.",
          "examples": ["CyberArk Privileged Access Manager", "BeyondTrust Password Safe", "HashiCorp Vault", "AWS/Azure native PAM"],
          "category": "Privileged Access Management"
        },
        {
          "id": "identity_8",
          "question": "Are Just-in-Time (JIT) access controls implemented?",
          "description": "Time-limited privileged access that minimizes standing privileges and reduces the attack surface.",
          "examples": ["Approval-based elevation", "Time-bound administrative access", "Automatic access revocation", "Emergency access procedures"],
          "category": "Just-in-Time Access"
        },
        {
          "id": "identity_9",
          "question": "Is User and Entity Behavior Analytics (UEBA) integrated?",
          "description": "Advanced analytics that detect anomalous activities indicating compromised accounts or insider threats.",
          "examples": ["Unusual access patterns", "Abnormal data access volumes", "Off-hours activity detection", "Privilege escalation monitoring"],
          "category": "Behavioral Analytics"
        },
        {
          "id": "identity_10",
          "question": "Do you support secure external partner access (B2B)?",
          "description": "Secure collaboration with external partners while maintaining security controls and optimal user experience.",
          "examples": ["B2B identity federation", "Guest user management", "Cross-tenant collaboration", "Partner identity verification"],
          "category": "External Access"
        }
      ]
    },
    "Data": {
      "weight": 0.18,
      "icon": "🗃️",
      "description": "Data protection, classification, governance, and loss prevention",
      "mandatory": false,
      "questionCount": 10,
      "questions": [
        {
          "id": "data_1",
          "question": "Is a comprehensive data classification scheme implemented?",
          "description": "Systematic data categorization based on sensitivity levels with appropriate handling requirements and protection controls.",
          "examples": ["Public/Internal/Confidential/Restricted levels", "Regulatory-specific classifications", "Business impact classifications", "Automated classification rules"],
          "category": "Data Classification"
        },
        {
          "id": "data_2",
          "question": "Are automated data classification tools deployed?",
          "description": "Machine learning and pattern recognition tools that automatically identify and classify sensitive data consistently across repositories.",
          "examples": ["Microsoft Purview Information Protection", "Varonis Data Classification", "Spirion Data Discovery", "AWS Macie"],
          "category": "Automated Classification"
        },
        {
          "id": "data_3",
          "question": "Is Data Loss Prevention (DLP) implemented across all channels?",
          "description": "Comprehensive DLP controls across email, web, endpoints, and cloud platforms to prevent unauthorized data transfers.",
          "examples": ["Email DLP policies", "Endpoint DLP agents", "Network DLP appliances", "Cloud DLP services"],
          "category": "Data Loss Prevention"
        },
        {
          "id": "data_4",
          "question": "Is data encrypted at rest across all storage systems?",
          "description": "Comprehensive encryption coverage for stored data across databases, file systems, and cloud storage platforms.",
          "examples": ["Database transparent encryption", "File system encryption", "Cloud storage encryption", "Backup encryption"],
          "category": "Encryption at Rest"
        },
        {
          "id": "data_5",
          "question": "Is data encrypted in transit across all communication channels?",
          "description": "End-to-end encryption of data during transmission using strong protocols across all communication channels.",
          "examples": ["TLS 1.3 for web traffic", "IPSec for network tunnels", "Email encryption (S/MIME)", "API encryption"],
          "category": "Encryption in Transit"
        },
        {
          "id": "data_6",
          "question": "Is centralized encryption key management implemented?",
          "description": "Enterprise key management system for secure generation, distribution, rotation, and lifecycle management of encryption keys.",
          "examples": ["Hardware Security Modules (HSM)", "Key Management Services", "Cloud key vaults", "Key rotation policies"],
          "category": "Key Management"
        },
        {
          "id": "data_7",
          "question": "Are comprehensive data governance policies enforced?",
          "description": "Formal data governance including data quality, privacy compliance, retention policies, and regulatory requirements.",
          "examples": ["Data stewardship programs", "Privacy impact assessments", "Retention schedules", "Data subject rights management"],
          "category": "Data Governance"
        },
        {
          "id": "data_8",
          "question": "Are granular data access controls implemented?",
          "description": "Fine-grained access permissions based on data classification, user attributes, and contextual factors.",
          "examples": ["Attribute-based access control (ABAC)", "Data-centric security policies", "Context-aware access", "Dynamic authorization"],
          "category": "Data Access Control"
        },
        {
          "id": "data_9",
          "question": "Are data discovery tools identifying sensitive data?",
          "description": "Automated tools that discover, catalog, and map sensitive data across the organization's repositories and systems.",
          "examples": ["Data discovery scanners", "Sensitive data identification", "Data lineage mapping", "Data catalog management"],
          "category": "Data Discovery"
        },
        {
          "id": "data_10",
          "question": "Are Cloud Access Security Brokers (CASB) protecting cloud data?",
          "description": "CASB solutions providing visibility, compliance, and threat protection for cloud application data usage.",
          "examples": ["Netskope CASB", "Zscaler Cloud Security", "Forcepoint CASB", "Microsoft Defender for Cloud Apps"],
          "category": "Cloud Data Security"
        }
      ]
    },
    "Device": {
      "weight": 0.15,
      "icon": "📱",
      "description": "Device security, management, compliance, and threat protection",
      "mandatory": false,
      "questionCount": 10,
      "questions": [
        {
          "id": "device_1",
          "question": "Do you maintain real-time inventory of all devices?",
          "description": "Complete visibility of all devices accessing corporate resources including managed devices, BYOD, and IoT devices.",
          "examples": ["Asset management platforms", "Network discovery tools", "Agent-based inventory", "Cloud device registration"],
          "category": "Device Inventory"
        },
        {
          "id": "device_2",
          "question": "Are devices managed by MDM/UEM solutions?",
          "description": "Centralized device management for policy enforcement and security control across all device types and platforms.",
          "examples": ["Microsoft Intune", "VMware Workspace ONE", "Jamf Pro", "Google Workspace device management"],
          "category": "Device Management"
        },
        {
          "id": "device_3",
          "question": "Is Endpoint Detection and Response (EDR) deployed?",
          "description": "Advanced endpoint threat detection that continuously monitors device activities and provides automated response capabilities.",
          "examples": ["CrowdStrike Falcon", "SentinelOne Singularity", "Carbon Black Cloud", "Microsoft Defender for Endpoint"],
          "category": "Endpoint Detection"
        },
        {
          "id": "device_4",
          "question": "Are Extended Detection and Response (XDR) capabilities implemented?",
          "description": "Unified threat detection and response across endpoints, network, email, and cloud environments for coordinated security.",
          "examples": ["Microsoft 365 Defender", "Palo Alto Cortex XDR", "Trend Micro Vision One", "Elastic Security"],
          "category": "Extended Detection"
        },
        {
          "id": "device_5",
          "question": "Are automated device compliance policies enforced?",
          "description": "Automated verification of device health and security configuration before granting network or application access.",
          "examples": ["Patch compliance checks", "Antivirus status verification", "Encryption validation", "Configuration baselines"],
          "category": "Compliance Enforcement"
        },
        {
          "id": "device_6",
          "question": "Is continuous device posture assessment implemented?",
          "description": "Real-time monitoring and assessment of device security posture throughout the entire device lifecycle.",
          "examples": ["Continuous compliance monitoring", "Configuration drift detection", "Real-time threat assessment", "Trust score calculation"],
          "category": "Posture Assessment"
        },
        {
          "id": "device_7",
          "question": "Are device trust scores used in access decisions?",
          "description": "Dynamic trust scoring that combines multiple security factors to determine device trustworthiness for access control decisions.",
          "examples": ["Risk-based device scoring", "Behavioral analysis integration", "Threat intelligence correlation", "Compliance weighting"],
          "category": "Trust Scoring"
        },
        {
          "id": "device_8",
          "question": "Can compromised devices be automatically isolated?",
          "description": "Automated response capabilities that immediately quarantine compromised devices to prevent lateral movement and contain threats.",
          "examples": ["Network access control (NAC)", "Automated quarantine policies", "Threat containment workflows", "Isolation procedures"],
          "category": "Automated Response"
        },
        {
          "id": "device_9",
          "question": "Is Mobile Threat Defense (MTD) implemented?",
          "description": "Mobile-specific threat protection that addresses unique mobile security threats beyond traditional endpoint security.",
          "examples": ["Mobile malware detection", "App risk assessment", "Network-based mobile threats", "Mobile phishing protection"],
          "category": "Mobile Security"
        },
        {
          "id": "device_10",
          "question": "Are hardware security features utilized for device integrity?",
          "description": "Hardware-based security modules that establish a trusted computing base and verify device integrity from boot-up.",
          "examples": ["TPM 2.0 implementation", "Secure Boot configuration", "Hardware attestation", "Trusted execution environments"],
          "category": "Hardware Security"
        }
      ]
    },
    "Network": {
      "weight": 0.15,
      "icon": "🌐",
      "description": "Network architecture, segmentation, encryption, and traffic control",
      "mandatory": false,
      "questionCount": 10,
      "questions": [
        {
          "id": "network_1",
          "question": "Is network micro-segmentation implemented?",
          "description": "Granular network segmentation that isolates workloads and limits attacker movement within the network infrastructure.",
          "examples": ["Software-defined segmentation", "VLAN-based isolation", "Application-layer segmentation", "Zero trust network architecture"],
          "category": "Network Segmentation"
        },
        {
          "id": "network_2",
          "question": "Are Zero Trust Network Access (ZTNA) solutions deployed?",
          "description": "Application-specific secure access that provides connectivity without exposing underlying network infrastructure to threats.",
          "examples": ["Zscaler Private Access", "Palo Alto Prisma Access", "Cloudflare Access", "Appgate SDP"],
          "category": "Zero Trust Network Access"
        },
        {
          "id": "network_3",
          "question": "Is Secure Access Service Edge (SASE) architecture implemented?",
          "description": "Cloud-delivered network security architecture that combines SD-WAN capabilities with comprehensive security services.",
          "examples": ["Zscaler SASE platform", "Palo Alto Prisma SASE", "Cisco SASE solutions", "VMware SASE"],
          "category": "SASE Architecture"
        },
        {
          "id": "network_4",
          "question": "Are Security Service Edge (SSE) capabilities deployed?",
          "description": "Cloud-delivered security services including SWG, CASB, FWaaS, and ZTNA for comprehensive network protection.",
          "examples": ["Secure Web Gateway (SWG)", "Cloud Access Security Broker", "Firewall-as-a-Service", "DNS security"],
          "category": "Security Service Edge"
        },
        {
          "id": "network_5",
          "question": "Are all network communications encrypted end-to-end?",
          "description": "Comprehensive encryption of network traffic to protect data in transit from interception and tampering.",
          "examples": ["TLS 1.3 for web traffic", "IPSec tunnel encryption", "WireGuard VPN", "mTLS for service communication"],
          "category": "Network Encryption"
        },
        {
          "id": "network_6",
          "question": "Is network traffic monitored and analyzed for threats?",
          "description": "Comprehensive network monitoring that analyzes traffic flows for suspicious patterns, policy violations, and security threats.",
          "examples": ["Network traffic analysis (NTA)", "Deep packet inspection", "Flow monitoring systems", "Behavioral network analysis"],
          "category": "Traffic Analysis"
        },
        {
          "id": "network_7",
          "question": "Can encrypted traffic be inspected for threats?",
          "description": "SSL/TLS inspection and metadata analysis capabilities to identify threats hiding within encrypted communications.",
          "examples": ["SSL/TLS inspection proxies", "Certificate analysis", "Encrypted traffic analytics", "JA3 fingerprinting"],
          "category": "Encrypted Traffic Inspection"
        },
        {
          "id": "network_8",
          "question": "Are software-defined perimeter (SDP) solutions deployed?",
          "description": "Software-defined security perimeters that create encrypted micro-tunnels for secure application access.",
          "examples": ["Appgate SDP platform", "Perimeter 81 solutions", "Banyan Security", "Google BeyondCorp"],
          "category": "Software-Defined Perimeter"
        },
        {
          "id": "network_9",
          "question": "Is DNS security implemented to prevent DNS-based attacks?",
          "description": "DNS security services that block malicious domains, prevent DNS exfiltration, and protect against DNS-based threats.",
          "examples": ["DNS filtering services", "DNS over HTTPS (DoH)", "Domain reputation services", "DNS tunneling detection"],
          "category": "DNS Security"
        },
        {
          "id": "network_10",
          "question": "Are network behavior analytics implemented?",
          "description": "Machine learning-based analytics that detect abnormal traffic patterns and potential security threats in network behavior.",
          "examples": ["AI-powered network monitoring", "Anomaly detection systems", "Behavioral baseline analysis", "ML threat detection"],
          "category": "Network Analytics"
        }
      ]
    },
    "Visibility": {
      "weight": 0.12,
      "icon": "👁️",
      "description": "Security monitoring, threat detection, and analytics capabilities",
      "mandatory": false,
      "questionCount": 8,
      "questions": [
        {
          "id": "visibility_1",
          "question": "Is a Security Information and Event Management (SIEM) system operational?",
          "description": "Centralized security event collection, correlation, and analysis from security tools and infrastructure components.",
          "examples": ["Splunk Enterprise Security", "IBM QRadar", "LogRhythm", "Elastic Security"],
          "category": "SIEM Platform"
        },
        {
          "id": "visibility_2",
          "question": "Are Security Orchestration, Automation and Response (SOAR) capabilities implemented?",
          "description": "Automated security processes and orchestrated response workflows that improve incident response speed and consistency.",
          "examples": ["Phantom (Splunk)", "Demisto (Palo Alto)", "Swimlane", "IBM Resilient"],
          "category": "Security Orchestration"
        },
        {
          "id": "visibility_3",
          "question": "Is User and Entity Behavior Analytics (UEBA) implemented?",
          "description": "Advanced behavioral analytics that detect anomalous activities indicating compromised accounts or insider threats.",
          "examples": ["Exabeam Advanced Analytics", "Securonix UEBA", "Varonis DatAlert", "Microsoft Sentinel UEBA"],
          "category": "Behavioral Analytics"
        },
        {
          "id": "visibility_4",
          "question": "Are behavioral baselines established for users and entities?",
          "description": "Established normal behavior patterns for users and entities that enable accurate anomaly detection and risk scoring.",
          "examples": ["User behavior profiling", "Entity behavior modeling", "Risk score calculations", "Baseline drift detection"],
          "category": "Behavioral Baselines"
        },
        {
          "id": "visibility_5",
          "question": "Are threat intelligence feeds integrated?",
          "description": "External threat intelligence integration that enhances detection capabilities with current threat indicators and context.",
          "examples": ["Commercial threat feeds", "Open source intelligence", "IoC integration", "Threat hunting platforms"],
          "category": "Threat Intelligence"
        },
        {
          "id": "visibility_6",
          "question": "Are proactive threat hunting activities conducted?",
          "description": "Hypothesis-driven security investigations that proactively search for advanced threats that evade automated detection.",
          "examples": ["Dedicated threat hunting teams", "Hunt automation platforms", "IoC hunting tools", "Threat hunting frameworks"],
          "category": "Threat Hunting"
        },
        {
          "id": "visibility_7",
          "question": "Is real-time security monitoring and alerting implemented?",
          "description": "Real-time security monitoring with immediate threat notification and appropriate escalation procedures.",
          "examples": ["Real-time dashboards", "Alert management systems", "SLA-based escalation", "24x7 monitoring"],
          "category": "Real-time Monitoring"
        },
        {
          "id": "visibility_8",
          "question": "What percentage of systems send logs to your SIEM?",
          "description": "Comprehensive log collection coverage across systems and applications to ensure complete security visibility.",
          "examples": ["Universal log collectors", "Agent-based collection", "API log integration", "Cloud log aggregation"],
          "category": "Log Coverage"
        }
      ]
    },
    "Application": {
      "weight": 0.12,
      "icon": "💻",
      "description": "Application security, development practices, and workload protection",
      "mandatory": false,
      "questionCount": 8,
      "questions": [
        {
          "id": "application_1",
          "question": "Do you maintain complete application inventory?",
          "description": "Comprehensive visibility of all applications across on-premises, cloud, and SaaS environments including shadow IT discovery.",
          "examples": ["Application discovery tools", "CASB shadow IT detection", "Service catalogs", "Asset management integration"],
          "category": "Application Inventory"
        },
        {
          "id": "application_2",
          "question": "Are regular security assessments conducted on applications?",
          "description": "Systematic security testing including vulnerability assessments, penetration testing, and code security reviews.",
          "examples": ["SAST/DAST scanning", "Penetration testing", "Security code reviews", "Vulnerability management"],
          "category": "Security Testing"
        },
        {
          "id": "application_3",
          "question": "Are API security gateways implemented?",
          "description": "Comprehensive API security controls including authentication, authorization, rate limiting, and threat protection.",
          "examples": ["API Gateway security", "OAuth/JWT management", "API threat detection", "Rate limiting controls"],
          "category": "API Security"
        },
        {
          "id": "application_4",
          "question": "Is DevSecOps integrated into development lifecycles?",
          "description": "Security practices seamlessly integrated into development processes including secure coding and automated security testing.",
          "examples": ["Security in CI/CD pipelines", "Automated security testing", "Security gates", "Secure code training"],
          "category": "DevSecOps Integration"
        },
        {
          "id": "application_5",
          "question": "Are Cloud Workload Protection Platforms (CWPP) deployed?",
          "description": "Comprehensive workload protection across cloud environments including runtime security and compliance monitoring.",
          "examples": ["Aqua Security platform", "Prisma Cloud (Twistlock)", "Sysdig Secure", "Trend Micro Cloud One"],
          "category": "Workload Protection"
        },
        {
          "id": "application_6",
          "question": "Are container security solutions implemented?",
          "description": "Specialized security controls for containerized applications including image scanning and runtime protection.",
          "examples": ["Container image scanning", "Runtime protection", "Kubernetes security", "Registry security"],
          "category": "Container Security"
        },
        {
          "id": "application_7",
          "question": "Is Runtime Application Self-Protection (RASP) implemented?",
          "description": "Runtime application protection that monitors application behavior and blocks attacks from within running applications.",
          "examples": ["Contrast Security RASP", "Imperva Runtime Protection", "Sqreen", "Waratek Application Security"],
          "category": "Runtime Protection"
        },
        {
          "id": "application_8",
          "question": "Are Web Application Firewalls (WAF) protecting applications?",
          "description": "WAF solutions that filter and monitor HTTP traffic between web applications and users to prevent attacks.",
          "examples": ["Cloudflare WAF", "AWS WAF", "F5 Advanced WAF", "Azure Application Gateway"],
          "category": "Web Application Security"
        }
      ]
    },
    "SecurityOps": {
      "weight": 0.10,
      "icon": "🛡️",
      "description": "Security operations center maturity and operational effectiveness",
      "mandatory": false,
      "questionCount": 8,
      "questions": [
        {
          "id": "secops_1",
          "question": "Is a 24x7 Security Operations Center (SOC) operational?",
          "description": "Continuous security monitoring and incident response capabilities with dedicated security analysts and defined escalation procedures.",
          "examples": ["Internal SOC operations", "Managed SOC services", "Hybrid SOC model", "Follow-the-sun coverage"],
          "category": "SOC Operations"
        },
        {
          "id": "secops_2",
          "question": "Are SOC processes documented and standardized?",
          "description": "Formal documentation and standardization of security operations procedures for consistent and effective security operations.",
          "examples": ["Standard Operating Procedures (SOPs)", "Incident response playbooks", "Escalation procedures", "Training materials"],
          "category": "Process Standardization"
        },
        {
          "id": "secops_3",
          "question": "Is threat detection automated with low false positives?",
          "description": "Automated threat detection systems with tuned rules and machine learning to minimize false positives and alert fatigue.",
          "examples": ["ML-based threat detection", "Rule optimization", "Behavioral analysis engines", "Threat correlation"],
          "category": "Automated Detection"
        },
        {
          "id": "secops_4",
          "question": "Are incident response times measured and optimized?",
          "description": "Systematic measurement and continuous optimization of incident response metrics including MTTD and MTTR.",
          "examples": ["Mean Time to Detect (MTTD)", "Mean Time to Respond (MTTR)", "SLA monitoring", "Performance dashboards"],
          "category": "Response Metrics"
        },
        {
          "id": "secops_5",
          "question": "Is security orchestration implemented across tools?",
          "description": "Orchestrated security workflows that coordinate responses across multiple security tools for efficient incident handling.",
          "examples": ["SOAR platform integration", "Workflow automation", "Tool API integration", "Cross-platform orchestration"],
          "category": "Security Orchestration"
        },
        {
          "id": "secops_6",
          "question": "Are threat intelligence capabilities integrated?",
          "description": "Threat intelligence integration that enhances detection, investigation, and response capabilities with contextual information.",
          "examples": ["Threat intelligence platforms", "IoC management", "Contextual enrichment", "Attribution analysis"],
          "category": "Threat Intelligence Integration"
        },
        {
          "id": "secops_7",
          "question": "Are security metrics reported to leadership regularly?",
          "description": "Regular reporting of security metrics and key performance indicators to leadership to demonstrate security effectiveness.",
          "examples": ["Executive dashboards", "Security KPI reporting", "Risk metrics", "Trend analysis"],
          "category": "Security Reporting"
        },
        {
          "id": "secops_8",
          "question": "Is proactive threat hunting conducted regularly?",
          "description": "Systematic and regular threat hunting activities to identify advanced threats that evade automated detection systems.",
          "examples": ["Dedicated hunting teams", "Hunt hypotheses", "Advanced analytics", "Threat hunting tools"],
          "category": "Proactive Hunting"
        }
      ]
    },
    "Automation": {
      "weight": 0.08,
      "icon": "🤖",
      "description": "Security automation, orchestration, and process optimization",
      "mandatory": false,
      "questionCount": 8,
      "questions": [
        {
          "id": "automation_1",
          "question": "Are security policies automatically enforced?",
          "description": "Automated enforcement of security policies across all systems to ensure consistent application without manual intervention.",
          "examples": ["Policy as code implementations", "Configuration management", "Compliance automation", "Automated remediation"],
          "category": "Policy Automation"
        },
        {
          "id": "automation_2",
          "question": "Are incident response processes automated?",
          "description": "Automation of incident response workflows including detection, classification, containment, and initial response actions.",
          "examples": ["Automated incident workflows", "Response orchestration", "Notification automation", "Escalation procedures"],
          "category": "Incident Automation"
        },
        {
          "id": "automation_3",
          "question": "Are security remediation actions automated?",
          "description": "Automated remediation capabilities for common security issues including patching, blocking, and system quarantine.",
          "examples": ["Automated patch management", "Threat blocking", "System isolation", "Vulnerability remediation"],
          "category": "Automated Remediation"
        },
        {
          "id": "automation_4",
          "question": "Are compliance checks and reporting automated?",
          "description": "Automated compliance monitoring and reporting systems for continuous adherence to policies and regulations.",
          "examples": ["Compliance dashboards", "Automated auditing", "Regulatory reporting", "Control testing"],
          "category": "Compliance Automation"
        },
        {
          "id": "automation_5",
          "question": "Are security tools integrated for data sharing?",
          "description": "API-based integration between security tools to enable automated data sharing and threat intelligence correlation.",
          "examples": ["Security tool APIs", "Data connectors", "Threat intelligence sharing", "Cross-platform integration"],
          "category": "Tool Integration"
        },
        {
          "id": "automation_6",
          "question": "Are security playbooks automated across tools?",
          "description": "Automated security playbooks that orchestrate complex security procedures across multiple tools and systems.",
          "examples": ["SOAR playbook automation", "Multi-tool workflows", "Orchestration engines", "Response automation"],
          "category": "Playbook Automation"
        },
        {
          "id": "automation_7",
          "question": "Are access decisions automated based on risk?",
          "description": "Automated access control decisions using risk scoring, policy engines, and contextual factors for dynamic authorization.",
          "examples": ["Risk-based access control", "Dynamic authorization", "Policy decision points", "Context-aware access"],
          "category": "Access Automation"
        },
        {
          "id": "automation_8",
          "question": "Is continuous trust validation automated?",
          "description": "Automated continuous assessment and validation of trust levels based on real-time security signals and behavior.",
          "examples": ["Continuous trust assessment", "Dynamic trust scoring", "Behavioral validation", "Real-time risk evaluation"],
          "category": "Trust Automation"
        }
      ]
    },
    "TPRM": {
      "weight": 0.05,
      "icon": "🤝",
      "description": "Third-party risk management and vendor security oversight",
      "mandatory": false,
      "questionCount": 5,
      "questions": [
        {
          "id": "tprm_1",
          "question": "Is formal third-party risk assessment conducted?",
          "description": "Systematic evaluation of vendor security posture before onboarding including questionnaires, assessments, and risk ratings.",
          "examples": ["Security questionnaires", "Vendor risk assessments", "Third-party audits", "Security scorecards"],
          "category": "Vendor Assessment"
        },
        {
          "id": "tprm_2",
          "question": "Is continuous monitoring of vendor security implemented?",
          "description": "Ongoing monitoring of vendor security posture through security ratings, threat intelligence, and automated monitoring tools.",
          "examples": ["Security rating services", "Continuous monitoring platforms", "Vendor threat intelligence", "Risk dashboards"],
          "category": "Continuous Monitoring"
        },
        {
          "id": "tprm_3",
          "question": "Are contractual security requirements enforced?",
          "description": "Formal security requirements in vendor contracts including security standards, incident notification, and audit rights.",
          "examples": ["Security contract clauses", "SLA requirements", "Audit rights", "Incident notification requirements"],
          "category": "Contract Security"
        },
        {
          "id": "tprm_4",
          "question": "Is vendor system access monitored and controlled?",
          "description": "Strict controls and monitoring for vendor access to organizational systems including privileged access management.",
          "examples": ["Vendor access management", "Privileged access controls", "Session monitoring", "Time-limited access"],
          "category": "Access Control"
        },
        {
          "id": "tprm_5",
          "question": "Are fourth-party (vendor's vendor) risks evaluated?",
          "description": "Assessment of extended supply chain risks including vendors' own suppliers and service providers.",
          "examples": ["Supply chain mapping", "Fourth-party assessments", "Extended due diligence", "Cascade risk analysis"],
          "category": "Supply Chain Risk"
        }
      ]
    },
    "Framework": {
      "weight": 0.05,
      "icon": "📋",
      "description": "Framework alignment, compliance, and governance standards",
      "mandatory": true,
      "questionCount": 5,
      "questions": [
        {
          "id": "framework_1",
          "question": "Is your organization aligned with the NIST Cybersecurity Framework?",
          "description": "Implementation of NIST CSF core functions (Identify, Protect, Detect, Respond, Recover) with appropriate controls and processes.",
          "examples": ["NIST CSF assessment", "Framework implementation", "Maturity evaluation", "Gap analysis"],
          "category": "NIST Framework"
        },
        {
          "id": "framework_2",
          "question": "Is Continuous Threat Exposure Management (CTEM) implemented?",
          "description": "Systematic and continuous assessment of threat exposure through discovery, prioritization, validation, and mobilization.",
          "examples": ["Threat exposure platforms", "Continuous assessment", "Risk quantification", "Exposure validation"],
          "category": "Threat Exposure Management"
        },
        {
          "id": "framework_3",
          "question": "Are security mesh architecture principles adopted?",
          "description": "Distributed security architecture with embedded security capabilities and centralized policy orchestration.",
          "examples": ["Distributed security controls", "Policy orchestration", "Security service mesh", "Decentralized enforcement"],
          "category": "Security Architecture"
        },
        {
          "id": "framework_4",
          "question": "Is your organization compliant with relevant regulatory frameworks?",
          "description": "Compliance with applicable regulations such as GDPR, HIPAA, PCI DSS, SOX, and industry-specific standards.",
          "examples": ["GDPR compliance program", "HIPAA safeguards", "PCI DSS certification", "SOX controls"],
          "category": "Regulatory Compliance"
        },
        {
          "id": "framework_5",
          "question": "Are security policies regularly reviewed and updated?",
          "description": "Formal review cycles for security policies to ensure they remain current, relevant, and aligned with business needs.",
          "examples": ["Policy review schedules", "Update procedures", "Version control", "Stakeholder approval"],
          "category": "Policy Management"
        }
      ]
    }
  },
  "maturityLevels": {
    "0": {"name": "Not Implemented", "color": "#dc3545", "description": "No implementation or very limited ad-hoc measures"},
    "25": {"name": "Basic", "color": "#fd7e14", "description": "Initial implementation with basic capabilities"},
    "50": {"name": "Medium", "color": "#ffc107", "description": "Structured approach with documented processes"},
    "75": {"name": "High", "color": "#28a745", "description": "Comprehensive implementation with optimization"},
    "100": {"name": "Advanced", "color": "#155724", "description": "Mature, automated, and continuously optimized"}
  }
};

// Industry Benchmarks for Comparison
const industryBenchmarks = {
  "Technology": { Identity: 75, Device: 70, Network: 72, Application: 78, Data: 68, Visibility: 73, Automation: 65, TPRM: 60, SecurityOps: 71, Framework: 67 },
  "Financial Services": { Identity: 80, Device: 75, Network: 78, Application: 72, Data: 85, Visibility: 77, Automation: 68, TPRM: 75, SecurityOps: 80, Framework: 73 },
  "Healthcare": { Identity: 70, Device: 65, Network: 68, Application: 63, Data: 80, Visibility: 65, Automation: 55, TPRM: 58, SecurityOps: 67, Framework: 65 },
  "Manufacturing": { Identity: 65, Device: 62, Network: 60, Application: 58, Data: 68, Visibility: 60, Automation: 50, TPRM: 55, SecurityOps: 62, Framework: 60 },
  "Retail": { Identity: 68, Device: 64, Network: 62, Application: 60, Data: 72, Visibility: 62, Automation: 52, TPRM: 58, SecurityOps: 65, Framework: 62 },
  "Government": { Identity: 72, Device: 68, Network: 75, Application: 65, Data: 82, Visibility: 70, Automation: 60, TPRM: 70, SecurityOps: 75, Framework: 80 },
  "Education": { Identity: 62, Device: 58, Network: 60, Application: 55, Data: 70, Visibility: 58, Automation: 48, TPRM: 50, SecurityOps: 60, Framework: 58 },
  "Energy": { Identity: 70, Device: 68, Network: 72, Application: 62, Data: 75, Visibility: 68, Automation: 58, TPRM: 65, SecurityOps: 70, Framework: 68 },
  "Other": { Identity: 68, Device: 62, Network: 65, Application: 60, Data: 70, Visibility: 63, Automation: 55, TPRM: 52, SecurityOps: 65, Framework: 60 }
};

// Application State
let appState = {
  companyInfo: {},
  selectedPillars: [],
  questions: [],
  answers: {},
  currentQuestionIndex: 0,
  scores: {},
  overallScore: 0,
  currentPillar: '',
  pillarProgress: {},
  skippedPillars: new Set()
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Zero Trust Assessment app initializing...');
  try {
    loadSavedProgress();
    setupEventListeners();
    generatePillarCheckboxes();
    showSection('introduction-section');
    console.log('✅ Application initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing application:', error);
    alert('Error initializing application. Please refresh the page.');
  }
});

// Enhanced Event Listeners Setup
function setupEventListeners() {
  console.log('🎯 Setting up event listeners...');

  try {
    // Global Reset Button - NEW FEATURE
    const globalResetBtn = document.getElementById('global-reset-btn');
    if (globalResetBtn) {
      globalResetBtn.addEventListener('click', performGlobalReset);
    }

    // Introduction section
    const getStartedBtn = document.getElementById('get-started-btn');
    if (getStartedBtn) {
      getStartedBtn.addEventListener('click', () => {
        showSection('company-info-section');
        showGlobalResetButton();
      });
    }

    // Company info section
    const continueBtn = document.getElementById('continue-to-pillars');
    if (continueBtn) {
      continueBtn.addEventListener('click', handleCompanyInfoSubmit);
    }

    const backToIntroBtn = document.getElementById('back-to-intro');
    if (backToIntroBtn) {
      backToIntroBtn.addEventListener('click', () => {
        showSection('introduction-section');
        hideGlobalResetButton();
      });
    }

    // Pillar selection section
    const backBtn = document.getElementById('back-to-info');
    if (backBtn) {
      backBtn.addEventListener('click', () => showSection('company-info-section'));
    }

    const selectAllBtn = document.getElementById('select-all-recommended');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', selectAllPillars);
    }

    const startBtn = document.getElementById('start-assessment');
    if (startBtn) {
      startBtn.addEventListener('click', startAssessment);
    }

    // Assessment section
    const prevBtn = document.getElementById('prev-question');
    if (prevBtn) {
      prevBtn.addEventListener('click', previousQuestion);
    }

    const nextBtn = document.getElementById('next-question');
    if (nextBtn) {
      nextBtn.addEventListener('click', nextQuestion);
    }

    const finishBtn = document.getElementById('finish-assessment');
    if (finishBtn) {
      finishBtn.addEventListener('click', finishAssessment);
    }

    const skipPillarBtn = document.getElementById('skip-pillar');
    if (skipPillarBtn) {
      skipPillarBtn.addEventListener('click', skipCurrentPillar);
    }

    // Results section
    const exportPdfBtn = document.getElementById('export-pdf');
    if (exportPdfBtn) {
      exportPdfBtn.addEventListener('click', exportPdfReport);
    }

    const exportJsonBtn = document.getElementById('export-json');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', exportJsonData);
    }

    const restartBtn = document.getElementById('restart-assessment');
    if (restartBtn) {
      restartBtn.addEventListener('click', performGlobalReset);
    }

    console.log('✅ Event listeners set up successfully');
  } catch (error) {
    console.error('❌ Error setting up event listeners:', error);
  }
}

// Global Reset Functionality - NEW FEATURE
function performGlobalReset() {
  console.log('🔄 Performing global reset...');

  if (confirm('Are you sure you want to reset the assessment and return to the beginning? All progress will be lost.')) {
    try {
      // Clear all state
      appState = {
        companyInfo: {},
        selectedPillars: [],
        questions: [],
        answers: {},
        currentQuestionIndex: 0,
        scores: {},
        overallScore: 0,
        currentPillar: '',
        pillarProgress: {},
        skippedPillars: new Set()
      };

      // Clear local storage
      localStorage.removeItem('ztAssessmentProgress');

      // Reset UI
      showSection('introduction-section');
      hideGlobalResetButton();

      // Reset form values
      const companyForm = document.getElementById('company-form');
      if (companyForm) {
        companyForm.reset();
      }

      // Regenerate pillar checkboxes
      generatePillarCheckboxes();

      console.log('✅ Global reset completed successfully');

      // Show success message
      setTimeout(() => {
        alert('Assessment has been reset successfully!');
      }, 100);

    } catch (error) {
      console.error('❌ Error during global reset:', error);
      alert('Error resetting assessment. Please refresh the page manually.');
    }
  }
}

function showGlobalResetButton() {
  const resetBtn = document.getElementById('global-reset-btn');
  if (resetBtn) {
    resetBtn.classList.remove('hidden');
  }
}

function hideGlobalResetButton() {
  const resetBtn = document.getElementById('global-reset-btn');
  if (resetBtn) {
    resetBtn.classList.add('hidden');
  }
}

// Enhanced Section Management
function showSection(sectionId) {
  console.log('📄 Showing section:', sectionId);

  try {
    const sections = ['introduction-section', 'company-info-section', 'pillar-selection-section', 'assessment-section', 'results-section'];

    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section) {
        if (id === sectionId) {
          section.classList.remove('hidden');
        } else {
          section.classList.add('hidden');
        }
      }
    });

    // Show/hide progress info
    const progressInfo = document.getElementById('progress-info');
    if (progressInfo) {
      progressInfo.style.display = sectionId === 'assessment-section' ? 'block' : 'none';
    }

    console.log('✅ Section displayed successfully:', sectionId);
  } catch (error) {
    console.error('❌ Error showing section:', error);
  }
}

// Enhanced Company Info Handling
function handleCompanyInfoSubmit() {
  console.log('📝 Handling company info submit...');

  try {
    const companySize = document.getElementById('company-size').value;
    const industry = document.getElementById('industry').value;
    const cloudPlatform = document.getElementById('cloud-platform').value;

    console.log('Company info:', { companySize, industry, cloudPlatform });

    if (!companySize || !industry) {
      alert('Please fill in the required company information fields.');
      return;
    }

    appState.companyInfo = { companySize, industry, cloudPlatform };
    saveProgress();
    showSection('pillar-selection-section');

    console.log('✅ Company info submitted successfully');
  } catch (error) {
    console.error('❌ Error handling company info:', error);
    alert('Error saving company information. Please try again.');
  }
}

// Enhanced Pillar Generation with Progress Dots
function generatePillarCheckboxes() {
  console.log('📊 Generating pillar checkboxes...');

  try {
    const container = document.getElementById('pillar-checkboxes');
    if (!container) {
      console.error('Pillar checkboxes container not found');
      return;
    }

    container.innerHTML = '';

    Object.entries(assessmentData.pillars).forEach(([pillarName, pillarData]) => {
      const pillarElement = document.createElement('div');
      pillarElement.className = `pillar-checkbox ${pillarData.mandatory ? 'mandatory' : ''}`;

      pillarElement.innerHTML = `
        <input type="checkbox" 
               id="pillar-${pillarName}" 
               value="${pillarName}" 
               ${pillarData.mandatory ? 'checked disabled' : ''}>
        <div class="pillar-info">
          <div class="pillar-name">${pillarData.icon} ${pillarName}</div>
          <div class="pillar-description">${pillarData.description}</div>
          <div class="pillar-details">
            <span>${pillarData.questionCount} questions</span>
            <span class="pillar-weight">${Math.round(pillarData.weight * 100)}% weight</span>
          </div>
        </div>
      `;

      // Add event listener for checkbox
      const checkbox = pillarElement.querySelector('input[type="checkbox"]');
      checkbox.addEventListener('change', function() {
        if (this.checked) {
          pillarElement.classList.add('selected');
        } else {
          pillarElement.classList.remove('selected');
        }
      });

      // Pre-select mandatory pillars
      if (pillarData.mandatory) {
        pillarElement.classList.add('selected');
      }

      container.appendChild(pillarElement);
    });

    console.log('✅ Pillar checkboxes generated successfully');
  } catch (error) {
    console.error('❌ Error generating pillar checkboxes:', error);
  }
}

// Select All Pillars Functionality
function selectAllPillars() {
  console.log('✅ Selecting all recommended pillars...');

  try {
    const checkboxes = document.querySelectorAll('#pillar-checkboxes input[type="checkbox"]:not(:disabled)');
    checkboxes.forEach(checkbox => {
      checkbox.checked = true;
      checkbox.closest('.pillar-checkbox').classList.add('selected');
    });

    console.log('✅ All pillars selected successfully');
  } catch (error) {
    console.error('❌ Error selecting all pillars:', error);
  }
}

// Enhanced Assessment Start
function startAssessment() {
  console.log('🎯 Starting assessment...');

  try {
    const checkedPillars = document.querySelectorAll('#pillar-checkboxes input[type="checkbox"]:checked');
    const selectedPillars = Array.from(checkedPillars).map(cb => cb.value);

    if (selectedPillars.length === 0) {
      alert('Please select at least one pillar to assess.');
      return;
    }

    // Ensure Framework pillar is selected (mandatory)
    if (!selectedPillars.includes('Framework')) {
      alert('Framework pillar is mandatory and must be selected.');
      return;
    }

    appState.selectedPillars = selectedPillars;
    appState.questions = [];
    appState.currentQuestionIndex = 0;
    appState.pillarProgress = {};
    appState.skippedPillars = new Set();

    // Generate questions for selected pillars
    selectedPillars.forEach(pillarName => {
      if (assessmentData.pillars[pillarName]) {
        assessmentData.pillars[pillarName].questions.forEach(question => {
          appState.questions.push({
            ...question,
            pillar: pillarName
          });
        });
        // Initialize progress tracking
        appState.pillarProgress[pillarName] = {
          total: assessmentData.pillars[pillarName].questions.length,
          answered: 0,
          skipped: false
        };
      }
    });

    console.log('Questions generated:', appState.questions.length);
    console.log('Selected pillars:', selectedPillars);

    saveProgress();
    showSection('assessment-section');
    generatePillarNavigation();
    showCurrentQuestion();

    console.log('✅ Assessment started successfully');
  } catch (error) {
    console.error('❌ Error starting assessment:', error);
    alert('Error starting assessment. Please try again.');
  }
}

// Enhanced Pillar Navigation with Progress Dots - NEW FEATURE
function generatePillarNavigation() {
  console.log('🧭 Generating pillar navigation...');

  try {
    const container = document.getElementById('pillar-navigation');
    if (!container) {
      console.error('Pillar navigation container not found');
      return;
    }

    container.innerHTML = '';

    appState.selectedPillars.forEach(pillarName => {
      const pillarData = assessmentData.pillars[pillarName];
      const progress = appState.pillarProgress[pillarName];

      const navItem = document.createElement('div');
      navItem.className = `pillar-nav-item ${pillarData.mandatory ? 'mandatory' : ''}`;
      navItem.dataset.pillar = pillarName;

      // Calculate progress status for dot color - NEW FEATURE
      let progressStatus = 'not-started';
      if (progress.skipped) {
        progressStatus = 'not-started'; // Skipped questions don't count as progress
      } else if (progress.answered === progress.total) {
        progressStatus = 'completed';
      } else if (progress.answered > 0) {
        progressStatus = 'in-progress';
      }

      navItem.innerHTML = `
        <div style="display: flex; align-items: center; flex: 1;">
          <div class="progress-dot ${progressStatus}"></div>
          <span>${pillarData.icon} ${pillarName}</span>
        </div>
        <span class="pillar-progress-indicator">${progress.answered}/${progress.total}</span>
      `;

      // Add click handler to jump to pillar
      navItem.addEventListener('click', () => jumpToPillar(pillarName));

      container.appendChild(navItem);
    });

    console.log('✅ Pillar navigation generated successfully');
  } catch (error) {
    console.error('❌ Error generating pillar navigation:', error);
  }
}

// Jump to Specific Pillar
function jumpToPillar(pillarName) {
  console.log('🎯 Jumping to pillar:', pillarName);

  try {
    const pillarQuestions = appState.questions.filter(q => q.pillar === pillarName);
    if (pillarQuestions.length === 0) return;

    const firstPillarQuestionIndex = appState.questions.findIndex(q => q.pillar === pillarName);
    if (firstPillarQuestionIndex !== -1) {
      appState.currentQuestionIndex = firstPillarQuestionIndex;
      showCurrentQuestion();
      updateNavigationState();
    }

    console.log('✅ Jumped to pillar successfully');
  } catch (error) {
    console.error('❌ Error jumping to pillar:', error);
  }
}

// Enhanced Question Display
function showCurrentQuestion() {
  console.log('❓ Showing current question...');

  try {
    if (appState.currentQuestionIndex >= appState.questions.length) {
      finishAssessment();
      return;
    }

    const currentQuestion = appState.questions[appState.currentQuestionIndex];
    if (!currentQuestion) {
      console.error('Current question not found');
      return;
    }

    const pillarData = assessmentData.pillars[currentQuestion.pillar];

    // Update pillar title
    const pillarTitle = document.getElementById('current-pillar-title');
    if (pillarTitle) {
      pillarTitle.textContent = `${pillarData.icon} ${currentQuestion.pillar}`;
    }

    // Update question progress
    const questionProgress = document.getElementById('question-progress');
    if (questionProgress) {
      const pillarQuestions = appState.questions.filter(q => q.pillar === currentQuestion.pillar);
      const currentInPillar = appState.questions.slice(0, appState.currentQuestionIndex + 1)
        .filter(q => q.pillar === currentQuestion.pillar).length;
      questionProgress.textContent = `Question ${currentInPillar} of ${pillarQuestions.length}`;
    }

    // Update question text
    const questionText = document.getElementById('question-text');
    if (questionText) {
      questionText.textContent = currentQuestion.question;
    }

    // Update question description
    const questionDescription = document.getElementById('question-description');
    if (questionDescription) {
      questionDescription.textContent = currentQuestion.description;
    }

    // Update category tag
    const categoryTag = document.getElementById('question-category');
    if (categoryTag) {
      categoryTag.textContent = currentQuestion.category;
    }

    // Update examples list
    const examplesList = document.getElementById('examples-list');
    if (examplesList && currentQuestion.examples) {
      examplesList.innerHTML = '';
      currentQuestion.examples.forEach(example => {
        const li = document.createElement('li');
        li.textContent = example;
        examplesList.appendChild(li);
      });
    }

    // Generate answer options
    generateAnswerOptions(currentQuestion);

    // Update navigation buttons
    updateNavigationButtons();

    // Update pillar navigation state
    updateNavigationState();

    // Update skip pillar button state - NEW FEATURE
    updateSkipPillarButton(currentQuestion.pillar);

    appState.currentPillar = currentQuestion.pillar;

    console.log('✅ Question displayed successfully');
  } catch (error) {
    console.error('❌ Error showing current question:', error);
  }
}

// Update Skip Pillar Button State - NEW FEATURE
function updateSkipPillarButton(pillarName) {
  const skipPillarBtn = document.getElementById('skip-pillar');
  if (!skipPillarBtn) return;

  const pillarData = assessmentData.pillars[pillarName];

  if (pillarData && pillarData.mandatory) {
    // Disable skip button for mandatory pillars (like Framework)
    skipPillarBtn.disabled = true;
    skipPillarBtn.title = 'Cannot skip mandatory pillar';
    skipPillarBtn.textContent = 'Skip Pillar (Disabled)';
  } else {
    // Enable skip button for optional pillars
    skipPillarBtn.disabled = false;
    skipPillarBtn.title = 'Skip this pillar';
    skipPillarBtn.textContent = 'Skip Pillar';
  }
}

// Generate Answer Options
function generateAnswerOptions(question) {
  console.log('🎛️ Generating answer options...');

  try {
    const container = document.getElementById('question-options');
    if (!container) {
      console.error('Question options container not found');
      return;
    }

    container.innerHTML = '';

    const options = [
      { value: 100, label: 'Advanced (100)', description: 'Fully implemented with optimization and automation' },
      { value: 75, label: 'High (75)', description: 'Comprehensive implementation with some optimization' },
      { value: 50, label: 'Medium (50)', description: 'Structured approach with documented processes' },
      { value: 25, label: 'Basic (25)', description: 'Initial implementation with basic capabilities' },
      { value: 0, label: 'Not Implemented (0)', description: 'No implementation or very limited measures' }
    ];

    options.forEach(option => {
      const optionElement = document.createElement('div');
      optionElement.className = 'option-card';

      const isSelected = appState.answers[question.id] === option.value;
      if (isSelected) {
        optionElement.classList.add('selected');
      }

      optionElement.innerHTML = `
        <input type="radio" 
               name="question-${question.id}" 
               value="${option.value}" 
               ${isSelected ? 'checked' : ''}>
        <div class="option-content">
          <div class="option-name">${option.description}</div>
        </div>
        <div class="option-score">${option.value}</div>
      `;

      // Add event listener
      const radio = optionElement.querySelector('input[type="radio"]');
      radio.addEventListener('change', function() {
        if (this.checked) {
          // Remove selected class from all options
          container.querySelectorAll('.option-card').forEach(card => {
            card.classList.remove('selected');
          });

          // Add selected class to current option
          optionElement.classList.add('selected');

          // Save answer
          appState.answers[question.id] = parseInt(this.value);
          saveProgress();
          updatePillarProgress();
          updateNavigationState();

          console.log('Answer saved:', question.id, this.value);
        }
      });

      container.appendChild(optionElement);
    });

    console.log('✅ Answer options generated successfully');
  } catch (error) {
    console.error('❌ Error generating answer options:', error);
  }
}

// Update Pillar Progress Tracking
function updatePillarProgress() {
  try {
    Object.keys(appState.pillarProgress).forEach(pillarName => {
      const pillarQuestions = appState.questions.filter(q => q.pillar === pillarName);
      const answeredQuestions = pillarQuestions.filter(q => appState.answers[q.id] !== undefined);

      appState.pillarProgress[pillarName].answered = answeredQuestions.length;
    });

    generatePillarNavigation(); // Refresh navigation with updated progress
  } catch (error) {
    console.error('❌ Error updating pillar progress:', error);
  }
}

// Update Navigation State
function updateNavigationState() {
  try {
    const navItems = document.querySelectorAll('.pillar-nav-item');
    navItems.forEach(item => {
      item.classList.remove('active', 'completed');

      const pillarName = item.dataset.pillar;
      if (pillarName === appState.currentPillar) {
        item.classList.add('active');
      }

      const progress = appState.pillarProgress[pillarName];
      if (progress && progress.answered === progress.total) {
        item.classList.add('completed');
      }
    });
  } catch (error) {
    console.error('❌ Error updating navigation state:', error);
  }
}

// Update Navigation Buttons
function updateNavigationButtons() {
  try {
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    const finishBtn = document.getElementById('finish-assessment');

    if (prevBtn) {
      prevBtn.disabled = appState.currentQuestionIndex === 0;
    }

    if (nextBtn && finishBtn) {
      const isLastQuestion = appState.currentQuestionIndex >= appState.questions.length - 1;
      nextBtn.style.display = isLastQuestion ? 'none' : 'inline-flex';
      finishBtn.style.display = isLastQuestion ? 'inline-flex' : 'none';
    }
  } catch (error) {
    console.error('❌ Error updating navigation buttons:', error);
  }
}

// Navigation Functions
function previousQuestion() {
  console.log('⬅️ Going to previous question...');

  try {
    if (appState.currentQuestionIndex > 0) {
      appState.currentQuestionIndex--;
      showCurrentQuestion();
      saveProgress();
    }
  } catch (error) {
    console.error('❌ Error going to previous question:', error);
  }
}

function nextQuestion() {
  console.log('➡️ Going to next question...');

  try {
    if (appState.currentQuestionIndex < appState.questions.length - 1) {
      appState.currentQuestionIndex++;
      showCurrentQuestion();
      saveProgress();
    }
  } catch (error) {
    console.error('❌ Error going to next question:', error);
  }
}

// Skip Current Pillar - Enhanced with Framework Protection
function skipCurrentPillar() {
  console.log('⏭️ Skipping current pillar...');

  try {
    const currentQuestion = appState.questions[appState.currentQuestionIndex];
    if (!currentQuestion) return;

    const currentPillar = currentQuestion.pillar;
    const pillarData = assessmentData.pillars[currentPillar];

    // Prevent skipping mandatory pillars - NEW FEATURE
    if (pillarData && pillarData.mandatory) {
      alert('Cannot skip mandatory pillar: ' + currentPillar);
      return;
    }

    if (confirm(`Are you sure you want to skip the ${currentPillar} pillar? This will move to the next pillar.`)) {
      // Mark pillar as skipped
      appState.skippedPillars.add(currentPillar);
      appState.pillarProgress[currentPillar].skipped = true;

      // Find next question from different pillar
      let nextQuestionIndex = appState.currentQuestionIndex;
      while (nextQuestionIndex < appState.questions.length && 
             appState.questions[nextQuestionIndex].pillar === currentPillar) {
        nextQuestionIndex++;
      }

      if (nextQuestionIndex >= appState.questions.length) {
        finishAssessment();
      } else {
        appState.currentQuestionIndex = nextQuestionIndex;
        showCurrentQuestion();
        saveProgress();
      }

      console.log('✅ Pillar skipped successfully:', currentPillar);
    }
  } catch (error) {
    console.error('❌ Error skipping pillar:', error);
  }
}

// Enhanced Results Calculation
function calculateResults() {
  console.log('📊 Calculating results...');

  try {
    appState.scores = {};
    let totalWeightedScore = 0;
    let totalWeight = 0;

    appState.selectedPillars.forEach(pillarName => {
      if (appState.skippedPillars.has(pillarName)) {
        console.log(`Skipping calculation for pillar: ${pillarName}`);
        return;
      }

      const pillarData = assessmentData.pillars[pillarName];
      const pillarQuestions = appState.questions.filter(q => q.pillar === pillarName);
      const answeredQuestions = pillarQuestions.filter(q => appState.answers[q.id] !== undefined);

      if (answeredQuestions.length > 0) {
        const pillarScore = answeredQuestions.reduce((sum, q) => sum + appState.answers[q.id], 0) / answeredQuestions.length;
        appState.scores[pillarName] = Math.round(pillarScore * 10) / 10;

        totalWeightedScore += pillarScore * pillarData.weight;
        totalWeight += pillarData.weight;

        console.log(`${pillarName}: ${pillarScore.toFixed(1)} (weight: ${pillarData.weight})`);
      }
    });

    appState.overallScore = totalWeight > 0 ? Math.round((totalWeightedScore / totalWeight) * 10) / 10 : 0;

    console.log('Overall Score:', appState.overallScore);
    console.log('✅ Results calculated successfully');

    return appState.overallScore;
  } catch (error) {
    console.error('❌ Error calculating results:', error);
    return 0;
  }
}

// Finish Assessment
function finishAssessment() {
  console.log('🏁 Finishing assessment...');

  try {
    calculateResults();
    saveProgress();
    showSection('results-section');
    displayResults();

    console.log('✅ Assessment finished successfully');
  } catch (error) {
    console.error('❌ Error finishing assessment:', error);
    alert('Error finishing assessment. Please try again.');
  }
}

// Display Results with Enhanced Charts - WHITE GRID LINES FEATURE
function displayResults() {
  console.log('📈 Displaying results...');

  try {
    displayOverallScore();
    createCharts();
    displayScoresTable();
    displayGapAnalysis();
    displayRecommendations();

    console.log('✅ Results displayed successfully');
  } catch (error) {
    console.error('❌ Error displaying results:', error);
  }
}

function displayOverallScore() {
  try {
    const scoreValue = document.getElementById('overall-score-value');
    const scoreDescription = document.getElementById('overall-score-description');

    if (scoreValue) {
      scoreValue.textContent = appState.overallScore.toFixed(1);
      scoreValue.className = `score-display ${getScoreClass(appState.overallScore)}`;
    }

    if (scoreDescription) {
      const riskLevel = getRiskLevel(appState.overallScore);
      scoreDescription.innerHTML = `Your organization shows <strong>${riskLevel}</strong> with ${getScoreDescription(appState.overallScore)}`;
    }
  } catch (error) {
    console.error('❌ Error displaying overall score:', error);
  }
}

function getScoreClass(score) {
  if (score <= 20) return 'score-critical';
  if (score <= 40) return 'score-high';
  if (score <= 60) return 'score-medium';
  if (score <= 80) return 'score-low';
  return 'score-very-low';
}

function getRiskLevel(score) {
  if (score <= 20) return 'Critical Risk';
  if (score <= 40) return 'High Risk';
  if (score <= 60) return 'Medium Risk';
  if (score <= 80) return 'Low Risk';
  return 'Very Low Risk';
}

function getScoreDescription(score) {
  if (score <= 20) return 'significant security gaps requiring immediate attention across multiple domains.';
  if (score <= 40) return 'foundational security measures in place but major improvements needed.';
  if (score <= 60) return 'moderate security posture with structured processes but optimization opportunities.';
  if (score <= 80) return 'strong security foundation with comprehensive controls and some optimization.';
  return 'mature security posture with advanced controls and continuous optimization.';
}

// Enhanced Chart Creation with White Grid Lines - NEW FEATURE
function createCharts() {
  console.log('📊 Creating charts...');

  try {
    createRadarChart();
    createBarChart();

    console.log('✅ Charts created successfully');
  } catch (error) {
    console.error('❌ Error creating charts:', error);
  }
}

function createRadarChart() {
  try {
    const ctx = document.getElementById('radar-chart');
    if (!ctx) return;

    const labels = Object.keys(appState.scores);
    const data = labels.map(pillar => appState.scores[pillar] || 0);

    new Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Your Score',
          data: data,
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          borderWidth: 2,
          pointBackgroundColor: '#1FB8CD',
          pointBorderColor: '#1FB8CD',
          pointRadius: 5,
          pointHoverRadius: 7,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            min: 0,
            ticks: {
              stepSize: 20,
              color: 'rgba(255, 255, 255, 0.8)', // White tick labels for visibility
              backdropColor: 'transparent'
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.3)' // WHITE GRID LINES - NEW FEATURE
            },
            angleLines: {
              color: 'rgba(255, 255, 255, 0.3)' // WHITE ANGLE LINES - NEW FEATURE
            },
            pointLabels: {
              font: {
                size: 12
              },
              color: 'rgba(19, 52, 59, 0.9)' // Dark labels for readability
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.raw.toFixed(1)}%`;
              }
            }
          }
        }
      }
    });
  } catch (error) {
    console.error('❌ Error creating radar chart:', error);
  }
}

function createBarChart() {
  try {
    const ctx = document.getElementById('bar-chart');
    if (!ctx) return;

    const labels = Object.keys(appState.scores);
    const yourScores = labels.map(pillar => appState.scores[pillar] || 0);
    const benchmarks = industryBenchmarks[appState.companyInfo.industry] || industryBenchmarks.Other;
    const benchmarkScores = labels.map(pillar => benchmarks[pillar] || 60);

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Your Score',
          data: yourScores,
          backgroundColor: '#1FB8CD',
          borderRadius: 4,
          borderSkipped: false
        }, {
          label: `${appState.companyInfo.industry || 'Industry'} Benchmark`,
          data: benchmarkScores,
          backgroundColor: '#B4413C',
          borderRadius: 4,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 20
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.raw.toFixed(1)}%`;
              }
            }
          }
        }
      }
    });
  } catch (error) {
    console.error('❌ Error creating bar chart:', error);
  }
}

// Display Scores Table
function displayScoresTable() {
  try {
    const tbody = document.querySelector('#scores-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    Object.entries(appState.scores).forEach(([pillarName, score]) => {
      const pillarData = assessmentData.pillars[pillarName];
      if (!pillarData) return;

      const weight = Math.round(pillarData.weight * 100);
      const weightedScore = (score * pillarData.weight).toFixed(1);
      const maturityLevel = getMaturityLevel(score);

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${pillarData.icon} ${pillarName}</td>
        <td class="score-cell ${getScoreClass(score)}">${score.toFixed(1)}%</td>
        <td>${weight}%</td>
        <td>${weightedScore}</td>
        <td class="maturity-cell">${maturityLevel}</td>
      `;

      tbody.appendChild(row);
    });
  } catch (error) {
    console.error('❌ Error displaying scores table:', error);
  }
}

function getMaturityLevel(score) {
  if (score <= 20) return 'Not Implemented';
  if (score <= 40) return 'Basic';
  if (score <= 60) return 'Medium';
  if (score <= 80) return 'High';
  return 'Advanced';
}

// Display Gap Analysis
function displayGapAnalysis() {
  try {
    const container = document.getElementById('gap-analysis');
    if (!container) return;

    const gapPillars = Object.entries(appState.scores)
      .filter(([pillar, score]) => score < 70)
      .sort((a, b) => a[1] - b[1]);

    if (gapPillars.length === 0) {
      container.innerHTML = '<p>No significant gaps identified. Excellent security posture!</p>';
      return;
    }

    container.innerHTML = gapPillars.map(([pillarName, score]) => `
      <div class="gap-item">
        <div class="gap-title">${assessmentData.pillars[pillarName].icon} ${pillarName} (${score.toFixed(1)}%)</div>
        <div class="gap-description">${assessmentData.pillars[pillarName].description}</div>
      </div>
    `).join('');
  } catch (error) {
    console.error('❌ Error displaying gap analysis:', error);
  }
}

// Display Recommendations
function displayRecommendations() {
  try {
    const container = document.getElementById('recommendations');
    if (!container) return;

    const recommendations = generateRecommendations();

    if (recommendations.length === 0) {
      container.innerHTML = '<p>Excellent security posture! Continue monitoring and optimizing your Zero Trust implementation.</p>';
      return;
    }

    container.innerHTML = recommendations.map(rec => `
      <div class="recommendation-item">
        <div class="recommendation-title">
          ${rec.icon}
          <span>${rec.title}</span>
          <span class="recommendation-priority">${rec.priority}</span>
        </div>
        <div class="recommendation-description">${rec.description}</div>
      </div>
    `).join('');
  } catch (error) {
    console.error('❌ Error displaying recommendations:', error);
  }
}

function generateRecommendations() {
  const recommendations = [];

  try {
    // Critical gaps (score < 40)
    Object.entries(appState.scores).forEach(([pillarName, score]) => {
      if (score < 40) {
        recommendations.push({
          icon: '🚨',
          title: `Urgent: Strengthen ${pillarName} Security`,
          priority: 'CRITICAL',
          description: `Current score of ${score.toFixed(1)}% indicates significant security gaps. Immediate attention required to implement foundational controls in ${pillarName.toLowerCase()}.`
        });
      }
    });

    // High priority gaps (score 40-60)
    Object.entries(appState.scores).forEach(([pillarName, score]) => {
      if (score >= 40 && score < 60) {
        recommendations.push({
          icon: '⚠️',
          title: `Improve ${pillarName} Implementation`,
          priority: 'HIGH',
          description: `Score of ${score.toFixed(1)}% shows basic implementation. Focus on expanding coverage and implementing structured processes in ${pillarName.toLowerCase()}.`
        });
      }
    });

    // Medium priority improvements (score 60-80)
    Object.entries(appState.scores).forEach(([pillarName, score]) => {
      if (score >= 60 && score < 80) {
        recommendations.push({
          icon: '📈',
          title: `Optimize ${pillarName} Controls`,
          priority: 'MEDIUM',
          description: `Score of ${score.toFixed(1)}% indicates good foundation. Consider automation and optimization to achieve advanced maturity in ${pillarName.toLowerCase()}.`
        });
      }
    });

    return recommendations.slice(0, 5); // Limit to top 5 recommendations
  } catch (error) {
    console.error('❌ Error generating recommendations:', error);
    return [];
  }
}

// Export Functions
function exportPdfReport() {
  console.log('📄 Exporting PDF report...');

  try {
    // Create a comprehensive PDF report content
    const reportContent = generatePdfContent();

    // For now, download as HTML (in a real implementation, you'd use a PDF library)
    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zero-trust-assessment-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    console.log('✅ PDF report exported successfully');
  } catch (error) {
    console.error('❌ Error exporting PDF report:', error);
    alert('Error exporting PDF report. Please try again.');
  }
}

function generatePdfContent() {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Zero Trust Assessment Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .score { font-size: 48px; font-weight: bold; color: #1FB8CD; }
        .section { margin-bottom: 30px; }
        .pillar-score { display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #eee; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background-color: #f5f5f5; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Zero Trust Security Assessment Report</h1>
        <div class="score">${appState.overallScore.toFixed(1)}%</div>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
      </div>

      <div class="section">
        <h2>Company Information</h2>
        <p><strong>Company Size:</strong> ${appState.companyInfo.companySize || 'Not specified'}</p>
        <p><strong>Industry:</strong> ${appState.companyInfo.industry || 'Not specified'}</p>
        <p><strong>Cloud Platform:</strong> ${appState.companyInfo.cloudPlatform || 'Not specified'}</p>
      </div>

      <div class="section">
        <h2>Pillar Scores</h2>
        ${Object.entries(appState.scores).map(([pillar, score]) => 
          `<div class="pillar-score">
            <span>${pillar}</span>
            <span>${score.toFixed(1)}%</span>
          </div>`
        ).join('')}
      </div>

      <div class="section">
        <h2>Assessment Summary</h2>
        <p>This report summarizes your organization's Zero Trust maturity across ${Object.keys(appState.scores).length} security pillars.</p>
        <p>Overall Risk Level: <strong>${getRiskLevel(appState.overallScore)}</strong></p>
      </div>
    </body>
    </html>
  `;
}

function exportJsonData() {
  console.log('💾 Exporting JSON data...');

  try {
    const exportData = {
      timestamp: new Date().toISOString(),
      companyInfo: appState.companyInfo,
      selectedPillars: appState.selectedPillars,
      answers: appState.answers,
      scores: appState.scores,
      overallScore: appState.overallScore,
      skippedPillars: Array.from(appState.skippedPillars),
      questionCount: appState.questions.length,
      answeredCount: Object.keys(appState.answers).length
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zero-trust-assessment-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    console.log('✅ JSON data exported successfully');
  } catch (error) {
    console.error('❌ Error exporting JSON data:', error);
    alert('Error exporting JSON data. Please try again.');
  }
}

// Enhanced Progress Management
function saveProgress() {
  try {
    const progressData = {
      timestamp: new Date().toISOString(),
      companyInfo: appState.companyInfo,
      selectedPillars: appState.selectedPillars,
      answers: appState.answers,
      currentQuestionIndex: appState.currentQuestionIndex,
      scores: appState.scores,
      overallScore: appState.overallScore,
      currentPillar: appState.currentPillar,
      pillarProgress: appState.pillarProgress,
      skippedPillars: Array.from(appState.skippedPillars)
    };

    localStorage.setItem('ztAssessmentProgress', JSON.stringify(progressData));
    console.log('💾 Progress saved successfully');
  } catch (error) {
    console.error('❌ Error saving progress:', error);
  }
}

function loadSavedProgress() {
  try {
    const savedProgress = localStorage.getItem('ztAssessmentProgress');
    if (savedProgress) {
      const progressData = JSON.parse(savedProgress);

      // Restore state
      appState.companyInfo = progressData.companyInfo || {};
      appState.selectedPillars = progressData.selectedPillars || [];
      appState.answers = progressData.answers || {};
      appState.currentQuestionIndex = progressData.currentQuestionIndex || 0;
      appState.scores = progressData.scores || {};
      appState.overallScore = progressData.overallScore || 0;
      appState.currentPillar = progressData.currentPillar || '';
      appState.pillarProgress = progressData.pillarProgress || {};
      appState.skippedPillars = new Set(progressData.skippedPillars || []);

      console.log('📥 Progress loaded successfully');

      // Restore questions if assessment was in progress
      if (appState.selectedPillars.length > 0) {
        appState.questions = [];
        appState.selectedPillars.forEach(pillarName => {
          if (assessmentData.pillars[pillarName]) {
            assessmentData.pillars[pillarName].questions.forEach(question => {
              appState.questions.push({
                ...question,
                pillar: pillarName
              });
            });
          }
        });
      }
    }
  } catch (error) {
    console.error('❌ Error loading progress:', error);
  }
}

// Initialize app when DOM is loaded
console.log('🎯 Zero Trust Assessment application loaded successfully!');