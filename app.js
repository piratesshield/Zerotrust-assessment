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

// Industry benchmarks for comparison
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

// Application state
let appState = {
  companyInfo: {},
  selectedPillars: [],
  questions: [],
  answers: {},
  currentQuestionIndex: 0,
  scores: {},
  overallScore: 0,
  currentPillar: '',
  pillarProgress: {}
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Zero Trust Assessment app initializing...');
  loadSavedProgress();
  setupEventListeners();
  generatePillarCheckboxes();
  showSection('introduction-section');
});

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Introduction section
  const getStartedBtn = document.getElementById('get-started-btn');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => showSection('company-info-section'));
  }
  
  // Company info section
  const continueBtn = document.getElementById('continue-to-pillars');
  if (continueBtn) {
    continueBtn.addEventListener('click', handleCompanyInfoSubmit);
  }
  
  const backToIntroBtn = document.getElementById('back-to-intro');
  if (backToIntroBtn) {
    backToIntroBtn.addEventListener('click', () => showSection('introduction-section'));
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
    restartBtn.addEventListener('click', restartAssessment);
  }
}

function showSection(sectionId) {
  console.log('Showing section:', sectionId);
  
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
}

function handleCompanyInfoSubmit() {
  console.log('Handling company info submit...');
  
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
}

function generatePillarCheckboxes() {
  console.log('Generating pillar checkboxes...');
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
      <input type="checkbox" id="pillar-${pillarName}" value="${pillarName}" ${pillarData.mandatory ? 'checked disabled' : ''}>
      <div class="pillar-info">
        <div class="pillar-name">${pillarData.icon} ${pillarName}</div>
        <div class="pillar-description">${pillarData.description}</div>
        <div class="pillar-details">
          <span>${pillarData.questions.length} questions</span>
          <span class="pillar-weight">${Math.round(pillarData.weight * 100)}%</span>
        </div>
      </div>
    `;
    
    if (pillarData.mandatory) {
      pillarElement.classList.add('selected');
    }
    
    const checkbox = pillarElement.querySelector('input');
    checkbox.addEventListener('change', (e) => {
      if (!pillarData.mandatory) {
        pillarElement.classList.toggle('selected', e.target.checked);
        updateStartButton();
      }
    });
    
    pillarElement.addEventListener('click', (e) => {
      if (e.target.type !== 'checkbox' && !pillarData.mandatory) {
        checkbox.click();
      }
    });
    
    container.appendChild(pillarElement);
  });
  
  updateStartButton();
  console.log('Pillar checkboxes generated');
}

function selectAllPillars() {
  const checkboxes = document.querySelectorAll('#pillar-checkboxes input[type="checkbox"]:not(:disabled)');
  checkboxes.forEach(cb => {
    cb.checked = true;
    cb.closest('.pillar-checkbox').classList.add('selected');
  });
  updateStartButton();
}

function updateStartButton() {
  const startBtn = document.getElementById('start-assessment');
  const frameworkSelected = document.getElementById('pillar-Framework')?.checked;
  
  if (startBtn) {
    startBtn.disabled = !frameworkSelected;
  }
}

function startAssessment() {
  console.log('Starting assessment...');
  
  const selectedCheckboxes = document.querySelectorAll('#pillar-checkboxes input[type="checkbox"]:checked');
  
  if (selectedCheckboxes.length === 0) {
    alert('Please select at least the Framework pillar to assess.');
    return;
  }
  
  // Ensure Framework is always included
  appState.selectedPillars = Array.from(selectedCheckboxes).map(cb => cb.value);
  if (!appState.selectedPillars.includes('Framework')) {
    appState.selectedPillars.push('Framework');
  }
  
  console.log('Selected pillars:', appState.selectedPillars);
  
  generateQuestions();
  setupAssessmentLayout();
  showSection('assessment-section');
  displayCurrentQuestion();
  saveProgress();
}

function generateQuestions() {
  console.log('Generating questions...');
  appState.questions = [];
  appState.pillarProgress = {};
  
  appState.selectedPillars.forEach(pillarName => {
    const pillarData = assessmentData.pillars[pillarName];
    const pillarQuestions = pillarData.questions.map(q => ({
      ...q,
      pillar: pillarName
    }));
    appState.questions.push(...pillarQuestions);
    appState.pillarProgress[pillarName] = { completed: 0, total: pillarData.questions.length };
  });
  
  appState.currentQuestionIndex = 0;
  const totalQuestionsEl = document.getElementById('total-questions');
  if (totalQuestionsEl) {
    totalQuestionsEl.textContent = appState.questions.length;
  }
  
  console.log('Generated', appState.questions.length, 'questions');
}

function setupAssessmentLayout() {
  console.log('Setting up assessment layout...');
  
  // Generate pillar navigation
  const pillarNavList = document.getElementById('pillar-nav-list');
  if (!pillarNavList) return;
  
  pillarNavList.innerHTML = '';
  
  appState.selectedPillars.forEach(pillarName => {
    const pillarData = assessmentData.pillars[pillarName];
    const navItem = document.createElement('div');
    navItem.className = `pillar-nav-item ${pillarData.mandatory ? 'mandatory' : ''}`;
    navItem.innerHTML = `
      <span>${pillarData.icon} ${pillarName}</span>
      <span class="pillar-progress-indicator">0/${pillarData.questions.length}</span>
    `;
    navItem.addEventListener('click', () => jumpToPillar(pillarName));
    pillarNavList.appendChild(navItem);
  });
  
  console.log('Assessment layout set up');
}

function jumpToPillar(pillarName) {
  console.log('Jumping to pillar:', pillarName);
  const pillarQuestionIndex = appState.questions.findIndex(q => q.pillar === pillarName);
  if (pillarQuestionIndex !== -1) {
    appState.currentQuestionIndex = pillarQuestionIndex;
    displayCurrentQuestion();
  }
}

function displayCurrentQuestion() {
  console.log('Displaying question', appState.currentQuestionIndex + 1, 'of', appState.questions.length);
  
  const question = appState.questions[appState.currentQuestionIndex];
  if (!question) return;
  
  appState.currentPillar = question.pillar;
  
  // Update pillar navigation
  updatePillarNavigation(question.pillar);
  
  // Update question content
  const pillarTitle = document.getElementById('current-pillar-title');
  if (pillarTitle) {
    pillarTitle.textContent = question.pillar;
  }
  
  // Update pillar progress
  const currentPillarQuestions = appState.questions.filter(q => q.pillar === question.pillar);
  const currentPillarIndex = currentPillarQuestions.findIndex(q => q.id === question.id) + 1;
  
  const pillarQuestionNum = document.getElementById('pillar-question-num');
  const pillarTotalQuestions = document.getElementById('pillar-total-questions');
  if (pillarQuestionNum) pillarQuestionNum.textContent = currentPillarIndex;
  if (pillarTotalQuestions) pillarTotalQuestions.textContent = currentPillarQuestions.length;
  
  const questionContainer = document.getElementById('question-container');
  if (!questionContainer) return;
  
  questionContainer.innerHTML = `
    <div class="question-card">
      <h4 class="question-text">${question.question}</h4>
      <div class="question-description">${question.description}</div>
      <div class="question-options">
        ${Object.entries(assessmentData.maturityLevels).map(([score, level]) => `
          <div class="option-card" data-score="${score}">
            <input type="radio" name="current-question" value="${score}" ${appState.answers[question.id] == score ? 'checked' : ''}>
            <div class="option-content">
              <div class="option-name">${level.name}</div>
            </div>
            <div class="option-score">${score}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  // Add event listeners to options
  questionContainer.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', () => selectAnswer(card));
  });
  
  // Update examples
  updateExamples(question.examples, question.category);
  
  // Update progress and navigation
  updateProgress();
  updateNavigationButtons();
}

function updatePillarNavigation(currentPillar) {
  const navItems = document.querySelectorAll('.pillar-nav-item');
  navItems.forEach(item => {
    const pillarName = item.textContent.split(' ').slice(1).join(' ').split('0/')[0].trim();
    item.classList.toggle('active', pillarName === currentPillar);
    
    // Update progress indicator
    if (appState.pillarProgress[pillarName]) {
      const progressIndicator = item.querySelector('.pillar-progress-indicator');
      if (progressIndicator) {
        const { completed, total } = appState.pillarProgress[pillarName];
        progressIndicator.textContent = `${completed}/${total}`;
        
        if (completed === total) {
          item.classList.add('completed');
        }
      }
    }
  });
}

function selectAnswer(card) {
  const score = card.dataset.score;
  const question = appState.questions[appState.currentQuestionIndex];
  
  console.log('Selected answer:', score, 'for question:', question.id);
  
  const wasAnswered = appState.answers[question.id] !== undefined;
  appState.answers[question.id] = parseInt(score);
  
  // Update pillar progress
  if (!wasAnswered) {
    appState.pillarProgress[question.pillar].completed++;
  }
  
  // Update visual selection
  card.parentNode.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  
  // Update radio button
  const radioButton = card.querySelector('input');
  if (radioButton) {
    radioButton.checked = true;
  }
  
  // Enable navigation buttons
  updateNavigationButtons();
  updatePillarNavigation(question.pillar);
  saveProgress();
}

function updateExamples(examples, category) {
  const examplesContent = document.getElementById('examples-content');
  const categoryTag = document.getElementById('question-category');
  
  if (categoryTag) {
    categoryTag.textContent = category || 'Category';
  }
  
  if (!examplesContent || !examples) return;
  
  examplesContent.innerHTML = `
    <ul class="examples-list">
      ${examples.map(example => `<li>${example}</li>`).join('')}
    </ul>
  `;
}

function updateProgress() {
  const currentNum = document.getElementById('current-question-num');
  if (currentNum) {
    currentNum.textContent = appState.currentQuestionIndex + 1;
  }
}

function updateNavigationButtons() {
  const prevBtn = document.getElementById('prev-question');
  const nextBtn = document.getElementById('next-question');
  const finishBtn = document.getElementById('finish-assessment');
  const skipPillarBtn = document.getElementById('skip-pillar');
  
  if (prevBtn) {
    prevBtn.style.display = appState.currentQuestionIndex > 0 ? 'block' : 'none';
  }
  
  const question = appState.questions[appState.currentQuestionIndex];
  const hasAnswer = question && appState.answers[question.id] !== undefined;
  const isFrameworkPillar = question && question.pillar === 'Framework';
  
  if (nextBtn) {
    nextBtn.disabled = !hasAnswer;
    nextBtn.style.display = appState.currentQuestionIndex < appState.questions.length - 1 ? 'block' : 'none';
  }
  
  if (finishBtn) {
    const frameworkCompleted = checkFrameworkCompletion();
    finishBtn.disabled = !frameworkCompleted;
    finishBtn.style.display = appState.currentQuestionIndex === appState.questions.length - 1 ? 'block' : 'none';
  }
  
  if (skipPillarBtn) {
    skipPillarBtn.style.display = !isFrameworkPillar ? 'block' : 'none';
  }
}

function checkFrameworkCompletion() {
  const frameworkQuestions = appState.questions.filter(q => q.pillar === 'Framework');
  return frameworkQuestions.every(q => appState.answers[q.id] !== undefined);
}

function nextQuestion() {
  console.log('Going to next question...');
  if (appState.currentQuestionIndex < appState.questions.length - 1) {
    appState.currentQuestionIndex++;
    displayCurrentQuestion();
  }
}

function previousQuestion() {
  console.log('Going to previous question...');
  if (appState.currentQuestionIndex > 0) {
    appState.currentQuestionIndex--;
    displayCurrentQuestion();
  }
}

function skipCurrentPillar() {
  const currentPillar = appState.currentPillar;
  if (currentPillar === 'Framework') {
    alert('Framework pillar is mandatory and cannot be skipped.');
    return;
  }
  
  if (confirm(`Skip the entire ${currentPillar} pillar? You can return to it later.`)) {
    // Find next pillar or finish
    const remainingQuestions = appState.questions.slice(appState.currentQuestionIndex + 1);
    const nextDifferentPillarIndex = remainingQuestions.findIndex(q => q.pillar !== currentPillar);
    
    if (nextDifferentPillarIndex !== -1) {
      appState.currentQuestionIndex += nextDifferentPillarIndex + 1;
      displayCurrentQuestion();
    } else {
      // No more pillars, finish if Framework is complete
      if (checkFrameworkCompletion()) {
        finishAssessment();
      } else {
        alert('Please complete the Framework pillar before finishing the assessment.');
      }
    }
  }
}

function finishAssessment() {
  console.log('Finishing assessment...');
  
  if (!checkFrameworkCompletion()) {
    alert('Please complete the Framework pillar before finishing the assessment.');
    return;
  }
  
  calculateScores();
  showResults();
}

function calculateScores() {
  console.log('Calculating scores...');
  appState.scores = {};
  
  // Calculate pillar scores
  appState.selectedPillars.forEach(pillarName => {
    const pillarQuestions = appState.questions.filter(q => q.pillar === pillarName);
    let total = 0;
    let count = 0;
    
    pillarQuestions.forEach(question => {
      if (appState.answers[question.id] !== undefined) {
        total += appState.answers[question.id];
        count++;
      }
    });
    
    appState.scores[pillarName] = count > 0 ? Math.round(total / count) : 0;
  });
  
  // Calculate overall weighted score
  let weightedSum = 0;
  let totalWeight = 0;
  
  appState.selectedPillars.forEach(pillarName => {
    if (appState.scores[pillarName] !== undefined) {
      const weight = assessmentData.pillars[pillarName].weight;
      weightedSum += appState.scores[pillarName] * weight;
      totalWeight += weight;
    }
  });
  
  appState.overallScore = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
  
  console.log('Scores calculated:', appState.scores);
  console.log('Overall score:', appState.overallScore);
}

function showResults() {
  console.log('Showing results...');
  showSection('results-section');
  displayOverallScore();
  createCharts();
  displayScoresTable();
  displayGapAnalysis();
  displayRecommendations();
  saveProgress();
}

function displayOverallScore() {
  const container = document.getElementById('overall-score-display');
  if (!container) return;
  
  const riskLevel = getRiskLevel(appState.overallScore);
  const riskClass = riskLevel.toLowerCase().replace(' ', '-');
  
  container.innerHTML = `
    <div class="score-display score-${riskClass}">${appState.overallScore}%</div>
    <div class="score-label score-${riskClass}">${riskLevel} Risk Level</div>
    <p class="score-description">Your Zero Trust maturity assessment is complete. Based on ${Object.keys(appState.answers).length} answered questions across ${appState.selectedPillars.length} pillars, here's your comprehensive analysis.</p>
  `;
}

function getRiskLevel(score) {
  if (score <= 20) return 'Critical';
  if (score <= 40) return 'High';
  if (score <= 60) return 'Medium';
  if (score <= 80) return 'Low';
  return 'Very Low';
}

function createCharts() {
  console.log('Creating charts...');
  createRadarChart();
  createBarChart();
}

function createRadarChart() {
  const ctx = document.getElementById('radar-chart');
  if (!ctx) return;
  
  const labels = appState.selectedPillars;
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
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: { 
            stepSize: 20,
            color: 'rgba(119, 124, 124, 0.8)'
          },
          grid: {
            color: 'rgba(119, 124, 124, 0.2)'
          },
          pointLabels: {
            font: { size: 12 },
            color: 'rgba(19, 52, 59, 0.8)'
          }
        }
      },
      plugins: { 
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.label}: ${context.raw}%`;
            }
          }
        }
      }
    }
  });
}

function createBarChart() {
  const ctx = document.getElementById('bar-chart');
  if (!ctx) return;
  
  const labels = appState.selectedPillars;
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
              return `${context.dataset.label}: ${context.raw}%`;
            }
          }
        }
      }
    }
  });
}

function displayScoresTable() {
  const tbody = document.querySelector('#scores-table tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  appState.selectedPillars.forEach(pillarName => {
    const score = appState.scores[pillarName] || 0;
    const weight = Math.round(assessmentData.pillars[pillarName].weight * 100);
    const weightedScore = ((score * assessmentData.pillars[pillarName].weight) / 1).toFixed(1);
    const maturityLevel = getMaturityLevel(score);
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${assessmentData.pillars[pillarName].icon} ${pillarName}</td>
      <td class="score-cell">${score}%</td>
      <td>${weight}%</td>
      <td class="score-cell">${weightedScore}</td>
      <td class="maturity-cell">${maturityLevel.name}</td>
    `;
    tbody.appendChild(row);
  });
}

function getMaturityLevel(score) {
  if (score >= 81) return assessmentData.maturityLevels[100];
  if (score >= 61) return assessmentData.maturityLevels[75];
  if (score >= 41) return assessmentData.maturityLevels[50];
  if (score >= 21) return assessmentData.maturityLevels[25];
  return assessmentData.maturityLevels[0];
}

function displayGapAnalysis() {
  const container = document.getElementById('gap-analysis-content');
  if (!container) return;
  
  const gapPillars = appState.selectedPillars
    .map(pillar => ({ name: pillar, score: appState.scores[pillar] || 0 }))
    .filter(pillar => pillar.score < 50)
    .sort((a, b) => a.score - b.score);
  
  if (gapPillars.length === 0) {
    container.innerHTML = '<p style="color: var(--color-success); text-align: center;">No significant gaps identified. Excellent security posture!</p>';
    return;
  }
  
  container.innerHTML = gapPillars.map(pillar => `
    <div class="gap-item">
      <div class="gap-title">${assessmentData.pillars[pillar.name].icon} ${pillar.name} - ${pillar.score}% (${getMaturityLevel(pillar.score).name})</div>
      <p class="gap-description">${assessmentData.pillars[pillar.name].description}</p>
    </div>
  `).join('');
}

function displayRecommendations() {
  const container = document.getElementById('recommendations-list');
  if (!container) return;
  
  const lowestScorePillars = appState.selectedPillars
    .map(pillar => ({ name: pillar, score: appState.scores[pillar] || 0 }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 5);
  
  const recommendations = getRecommendations(lowestScorePillars);
  
  container.innerHTML = recommendations.map((rec, index) => `
    <div class="recommendation-item">
      <div class="recommendation-title">
        <span class="recommendation-priority">Priority ${index + 1}</span>
        ${rec.title}
      </div>
      <p class="recommendation-description">${rec.description}</p>
    </div>
  `).join('');
}

function getRecommendations(lowestPillars) {
  const recMap = {
    'Identity': { 
      title: 'Strengthen Identity Controls', 
      description: 'Implement comprehensive MFA, PAM, and risk-based authentication across all systems. Focus on passwordless authentication and behavioral analytics to reduce identity-based risks.' 
    },
    'Device': { 
      title: 'Enhance Device Security', 
      description: 'Deploy EDR/XDR solutions and continuous device posture assessment. Implement automated compliance enforcement and device trust scoring for access decisions.' 
    },
    'Network': { 
      title: 'Implement Network Segmentation', 
      description: 'Deploy ZTNA and micro-segmentation to reduce attack surface. Implement SASE architecture for cloud-delivered network security services.' 
    },
    'Application': { 
      title: 'Secure Applications', 
      description: 'Implement CWPP and integrate security into development lifecycle. Deploy API security gateways and runtime application protection (RASP).' 
    },
    'Data': { 
      title: 'Strengthen Data Protection', 
      description: 'Deploy comprehensive DLP and encryption across all data channels. Implement automated data classification and centralized key management.' 
    },
    'Visibility': { 
      title: 'Enhance Security Monitoring', 
      description: 'Implement SIEM/SOAR and behavioral analytics for threat detection. Establish proactive threat hunting capabilities and real-time monitoring.' 
    },
    'Automation': { 
      title: 'Increase Security Automation', 
      description: 'Automate incident response and security policy enforcement. Implement security orchestration across tools and continuous trust validation.' 
    },
    'TPRM': { 
      title: 'Improve Vendor Risk Management', 
      description: 'Implement continuous third-party risk monitoring and assessment. Establish contractual security requirements and fourth-party risk evaluation.' 
    },
    'SecurityOps': { 
      title: 'Mature SOC Operations', 
      description: 'Enhance threat detection capabilities and response automation. Implement standardized processes and regular security metrics reporting.' 
    },
    'Framework': { 
      title: 'Align with Security Frameworks', 
      description: 'Implement NIST framework and CTEM processes for continuous improvement. Ensure regulatory compliance and regular policy reviews.' 
    }
  };
  
  return lowestPillars.map(pillar => 
    recMap[pillar.name] || { title: `Improve ${pillar.name}`, description: `Focus on enhancing ${pillar.name} security capabilities.` }
  );
}

function exportPdfReport() {
  console.log('Exporting PDF report...');
  alert('PDF export functionality would be implemented with a library like jsPDF in a production environment. For now, please use the print function of your browser to save as PDF.');
  window.print();
}

function exportJsonData() {
  console.log('Exporting JSON data...');
  
  const results = {
    assessmentInfo: {
      title: "Zero Trust Security Assessment",
      version: "2024.1",
      timestamp: new Date().toISOString(),
      completedQuestions: Object.keys(appState.answers).length,
      totalQuestions: appState.questions.length
    },
    companyInfo: appState.companyInfo,
    overallScore: appState.overallScore,
    riskLevel: getRiskLevel(appState.overallScore),
    scores: appState.scores,
    selectedPillars: appState.selectedPillars,
    answers: appState.answers,
    pillarProgress: appState.pillarProgress
  };
  
  const dataStr = JSON.stringify(results, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `zero-trust-assessment-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  console.log('JSON data exported');
}

function restartAssessment() {
  if (confirm('Start a new assessment? This will clear all current data.')) {
    console.log('Restarting assessment...');
    
    // Clear saved progress
    localStorage.removeItem('ztAssessmentProgress');
    
    // Reset state
    appState = {
      companyInfo: {},
      selectedPillars: [],
      questions: [],
      answers: {},
      currentQuestionIndex: 0,
      scores: {},
      overallScore: 0,
      currentPillar: '',
      pillarProgress: {}
    };
    
    // Reset forms
    const companyForm = document.getElementById('company-form');
    if (companyForm) {
      companyForm.reset();
    }
    
    // Reset pillar selection
    generatePillarCheckboxes();
    
    showSection('introduction-section');
    console.log('Assessment restarted');
  }
}

function saveProgress() {
  try {
    localStorage.setItem('ztAssessmentProgress', JSON.stringify({
      companyInfo: appState.companyInfo,
      selectedPillars: appState.selectedPillars,
      answers: appState.answers,
      currentQuestionIndex: appState.currentQuestionIndex,
      pillarProgress: appState.pillarProgress,
      timestamp: new Date().toISOString()
    }));
    console.log('Progress saved');
  } catch (error) {
    console.warn('Could not save progress:', error);
  }
}

function loadSavedProgress() {
  try {
    const saved = localStorage.getItem('ztAssessmentProgress');
    if (saved) {
      const progress = JSON.parse(saved);
      
      // Check if saved progress is recent (within 7 days)
      const savedTime = new Date(progress.timestamp);
      const now = new Date();
      const daysDiff = (now - savedTime) / (1000 * 60 * 60 * 24);
      
      if (daysDiff <= 7 && progress.answers && Object.keys(progress.answers).length > 0) {
        if (confirm('Found previous assessment progress. Would you like to continue where you left off?')) {
          appState.companyInfo = progress.companyInfo || {};
          appState.selectedPillars = progress.selectedPillars || [];
          appState.answers = progress.answers || {};
          appState.currentQuestionIndex = progress.currentQuestionIndex || 0;
          appState.pillarProgress = progress.pillarProgress || {};
          
          // Restore form data
          if (appState.companyInfo.companySize) {
            const companySizeEl = document.getElementById('company-size');
            if (companySizeEl) companySizeEl.value = appState.companyInfo.companySize;
          }
          if (appState.companyInfo.industry) {
            const industryEl = document.getElementById('industry');
            if (industryEl) industryEl.value = appState.companyInfo.industry;
          }
          if (appState.companyInfo.cloudPlatform) {
            const cloudPlatformEl = document.getElementById('cloud-platform');
            if (cloudPlatformEl) cloudPlatformEl.value = appState.companyInfo.cloudPlatform;
          }
          
          console.log('Previous progress loaded');
        }
      }
    }
  } catch (error) {
    console.warn('Could not load saved progress:', error);
  }
}