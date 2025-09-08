// Complete Assessment Data with all 10 pillars and Excel-based scoring
const assessmentData = {
  "pillars": {
    "Identity": {
      "weight": 0.20,
      "icon": "🔐",
      "description": "Identity verification, access management, and privileged access controls",
      "questions": [
        {
          "id": "identity_1",
          "question": "Is your primary cloud directory centralized, and if not, is it synced with your internal Active Directory directories?",
          "description": "Synchronizing identities between on-premises Active Directory(s) and cloud directories enables consistent policy enforcement and centralized access control across all systems.",
          "options": [
            {"text": "Only cloud directory", "points": 2, "coefficient": 3},
            {"text": "Cloud synchronized with internal AD", "points": 1, "coefficient": 3},
            {"text": "Not synchronized", "points": 0, "coefficient": 3}
          ],
          "examples": ["Azure AD with cloud sync", "Okta Universal Directory", "Active Directory integration", "Identity federation"],
          "category": "Identity Infrastructure"
        },
        {
          "id": "identity_2",
          "question": "Is your identity provider integrated with all business applications including legacy systems?",
          "description": "Complete integration enables uniform access policies and single sign-on across your entire application portfolio, making identity the cornerstone of Zero Trust.",
          "options": [
            {"text": "Yes, all applications", "points": 2, "coefficient": 2},
            {"text": "Partially integrated", "points": 1, "coefficient": 2},
            {"text": "No integration", "points": 0, "coefficient": 2}
          ],
          "examples": ["SAML/OIDC integration", "Application proxy solutions", "Legacy connector tools", "Gallery applications"],
          "category": "Application Integration"
        },
        {
          "id": "identity_3",
          "question": "Have you defined and implemented conditional access policies?",
          "description": "Conditional access policies are at the heart of Zero Trust, evaluating identity, device, location, and application context before granting access to resources.",
          "options": [
            {"text": "Yes, multiple comprehensive policies", "points": 3, "coefficient": 2},
            {"text": "Yes, some basic policies", "points": 1, "coefficient": 2},
            {"text": "No, using Security Defaults", "points": 0, "coefficient": 2},
            {"text": "No policies implemented", "points": 0, "coefficient": 2}
          ],
          "examples": ["Location-based access", "Device compliance requirements", "Risk-based authentication", "Application-specific policies"],
          "category": "Conditional Access"
        },
        {
          "id": "identity_4",
          "question": "In access policies, do you use context criteria (location or device compliance) and risk assessment?",
          "description": "Advanced context parameters and real-time risk assessment enable adaptive authentication that adjusts security requirements based on user behavior patterns.",
          "options": [
            {"text": "Yes, both risk and context", "points": 2, "coefficient": 2},
            {"text": "Yes, context only", "points": 1, "coefficient": 2},
            {"text": "No advanced criteria", "points": 0, "coefficient": 2}
          ],
          "examples": ["Identity Protection risk scoring", "Device compliance status", "Impossible travel detection", "Behavioral analysis"],
          "category": "Risk Assessment"
        },
        {
          "id": "identity_5",
          "question": "Have you blocked the use of legacy vulnerable authentication protocols?",
          "description": "Legacy protocols like POP, SMTP, IMAP, and MAPI cannot enforce multi-factor authentication, making them preferred entry points for attacks.",
          "options": [
            {"text": "Yes, fully blocked", "points": 2, "coefficient": 2},
            {"text": "Partially blocked", "points": 1, "coefficient": 2},
            {"text": "No blocking implemented", "points": 0, "coefficient": 2}
          ],
          "examples": ["Block basic authentication", "Modern authentication only", "Protocol restrictions", "Legacy app migration"],
          "category": "Protocol Security"
        },
        {
          "id": "identity_6",
          "question": "Have you deployed strong multi-factor or passwordless authentication?",
          "description": "Passwordless authentication eliminates password-related vulnerabilities while MFA significantly reduces account compromise risk beyond traditional passwords.",
          "options": [
            {"text": "Passwordless authentication", "points": 4, "coefficient": 2},
            {"text": "MFA with FIDO2", "points": 2, "coefficient": 2},
            {"text": "Basic MFA", "points": 1, "coefficient": 2},
            {"text": "No MFA", "points": 0, "coefficient": 2}
          ],
          "examples": ["Windows Hello for Business", "FIDO2 security keys", "Biometric authentication", "Authenticator apps"],
          "category": "Authentication Methods"
        },
        {
          "id": "identity_7",
          "question": "Have you implemented SSO with your cloud applications and from user logon?",
          "description": "Single sign-on improves user experience while maintaining centralized access control and security policy enforcement across applications.",
          "options": [
            {"text": "SSO from logon to all apps", "points": 2, "coefficient": 2},
            {"text": "SSO between cloud apps", "points": 1, "coefficient": 2},
            {"text": "No SSO implemented", "points": 0, "coefficient": 2}
          ],
          "examples": ["Federated authentication", "Seamless SSO", "Application galleries", "Enterprise SSO portals"],
          "category": "Single Sign-On"
        },
        {
          "id": "identity_8",
          "question": "Have you connected your identity systems to your SIEM (e.g., Microsoft Sentinel)?",
          "description": "Identity logs contain critical authentication, group management, and provisioning information essential for security incident detection and investigation.",
          "options": [
            {"text": "Yes, fully integrated", "points": 1, "coefficient": 3},
            {"text": "No integration", "points": 0, "coefficient": 3}
          ],
          "examples": ["Azure AD to Sentinel", "Okta to Splunk", "Auth0 to QRadar", "Identity log streaming"],
          "category": "Security Integration"
        },
        {
          "id": "identity_9",
          "question": "Do you complement your identity approach with behavioral analysis (UEBA)?",
          "description": "User and Entity Behavior Analytics detect anomalous activities indicating compromised accounts or insider threats through behavioral pattern analysis.",
          "options": [
            {"text": "Yes, comprehensive UEBA", "points": 1, "coefficient": 1},
            {"text": "No behavioral analytics", "points": 0, "coefficient": 1}
          ],
          "examples": ["Microsoft Defender for Cloud Apps", "Unusual access patterns", "Off-hours activity detection", "Risk score calculations"],
          "category": "Behavioral Analytics"
        },
        {
          "id": "identity_10",
          "question": "Do you provide access to your environment for external partners/collaborators (B2B)?",
          "description": "Secure external collaboration enables business partnerships while maintaining consistent security controls through Bring-Your-Own-Identity scenarios.",
          "options": [
            {"text": "Yes, comprehensive B2B", "points": 1, "coefficient": 2},
            {"text": "No external access support", "points": 0, "coefficient": 2}
          ],
          "examples": ["B2B identity federation", "Guest user management", "Cross-tenant collaboration", "External user policies"],
          "category": "External Access"
        },
        {
          "id": "identity_11",
          "question": "Have you implemented identity governance and access management features?",
          "description": "Identity governance includes lifecycle management for identities and access, privileged account security, and the principle of least privilege enforcement.",
          "options": [
            {"text": "Yes, comprehensive governance", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No governance features", "points": 0, "coefficient": 2}
          ],
          "examples": ["Azure AD Identity Governance", "Access reviews", "Privileged Identity Management", "Lifecycle workflows"],
          "category": "Identity Governance"
        }
      ]
    },
    "Data": {
      "weight": 0.18,
      "icon": "🗃️",
      "description": "Data protection, classification, governance, and loss prevention",
      "questions": [
        {
          "id": "data_1",
          "question": "Have you defined a comprehensive data classification scheme?",
          "description": "Data classification categorizes information by type, sensitivity, and value to enable appropriate protection controls and regulatory compliance.",
          "options": [
            {"text": "Yes, comprehensive classification", "points": 1, "coefficient": 2},
            {"text": "No classification scheme", "points": 0, "coefficient": 2}
          ],
          "examples": ["Public/Internal/Confidential/Restricted", "Regulatory classifications", "Business impact levels", "GDPR/HIPAA compliance"],
          "category": "Data Classification"
        },
        {
          "id": "data_2",
          "question": "Have you implemented a data labeling system?",
          "description": "Data labeling systems enable automated protection policies and user awareness through manual labeling, template-based recognition, and AI-based classification.",
          "options": [
            {"text": "AI, templates and manual labeling", "points": 3, "coefficient": 3},
            {"text": "Templates and manual labeling", "points": 2, "coefficient": 3},
            {"text": "Manual labeling only", "points": 1, "coefficient": 3},
            {"text": "No labeling system", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft Information Protection", "Automated classifiers", "Sensitivity labels", "Template-based detection"],
          "category": "Data Labeling"
        },
        {
          "id": "data_3",
          "question": "Do you have a unified label system accessible by DLP systems and collaboration services?",
          "description": "Unified labeling makes classification available across platforms for retention rules, encryption protection, and automated policy enforcement.",
          "options": [
            {"text": "Yes, unified system", "points": 2, "coefficient": 2},
            {"text": "Partially unified", "points": 1, "coefficient": 2},
            {"text": "No unified system", "points": 0, "coefficient": 2}
          ],
          "examples": ["Cross-platform labels", "DLP integration", "Retention policies", "Automated protection"],
          "category": "Label Integration"
        },
        {
          "id": "data_4",
          "question": "Do you have a global system for data discovery and classification across on-premises and cloud environments?",
          "description": "Unified data governance provides comprehensive visibility and classification across all data repositories with automated discovery and cataloging.",
          "options": [
            {"text": "Yes, global discovery", "points": 2, "coefficient": 3},
            {"text": "Partially implemented", "points": 1, "coefficient": 3},
            {"text": "No global discovery", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft Purview", "Azure Purview", "Data cataloging", "Cross-cloud discovery"],
          "category": "Data Discovery"
        },
        {
          "id": "data_5",
          "question": "Do you have encryption for sensitive files integrated with your labeling function?",
          "description": "Encryption based on data classification ensures appropriate protection through user choice or automated policies based on assigned labels.",
          "options": [
            {"text": "Yes, integrated with labeling", "points": 2, "coefficient": 3},
            {"text": "Yes, with manual choice", "points": 1, "coefficient": 3},
            {"text": "No encryption implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Azure Information Protection", "Automated encryption", "Rights management", "Policy-based protection"],
          "category": "Data Encryption"
        },
        {
          "id": "data_6",
          "question": "Have you deployed DLP features on collaborative solutions like OneDrive, SharePoint, Teams?",
          "description": "Native DLP capabilities in collaboration platforms prevent data loss while maintaining productivity through automated monitoring and protection.",
          "options": [
            {"text": "Yes, comprehensive DLP", "points": 2, "coefficient": 3},
            {"text": "Partially deployed", "points": 1, "coefficient": 3},
            {"text": "No DLP implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft 365 DLP", "Teams protection", "SharePoint DLP", "OneDrive policies"],
          "category": "Data Loss Prevention"
        },
        {
          "id": "data_7",
          "question": "Do you use a CASB to automatically classify, block or encrypt sensitive files in transit?",
          "description": "CASB integration with classification systems enables real-time analysis, labeling, blocking, or encryption of data based on defined policies.",
          "options": [
            {"text": "Yes, automated protection", "points": 1, "coefficient": 1},
            {"text": "No CASB integration", "points": 0, "coefficient": 1}
          ],
          "examples": ["Microsoft Defender for Cloud Apps", "Automatic classification", "Upload blocking", "Policy enforcement"],
          "category": "Transit Protection"
        },
        {
          "id": "data_8",
          "question": "Are your users trained to use data classification tools effectively?",
          "description": "User education ensures effective implementation of data protection policies and classification accuracy through training and policy tips.",
          "options": [
            {"text": "Yes, comprehensive training", "points": 1, "coefficient": 1},
            {"text": "No user training", "points": 0, "coefficient": 1}
          ],
          "examples": ["Classification training", "Policy tips", "Security awareness", "User guidance"],
          "category": "User Education"
        },
        {
          "id": "data_9",
          "question": "Do you have a process that users are aware of in the event of a data breach?",
          "description": "Formal breach notification processes ensure regulatory compliance (GDPR, etc.) and enable rapid incident response within required timeframes.",
          "options": [
            {"text": "Yes, formal process", "points": 1, "coefficient": 1},
            {"text": "No formal process", "points": 0, "coefficient": 1}
          ],
          "examples": ["GDPR compliance", "72-hour notification", "Incident procedures", "User reporting process"],
          "category": "Breach Response"
        },
        {
          "id": "data_10",
          "question": "Have you deployed DLP features on Windows 10/11 or macOS endpoints?",
          "description": "Endpoint DLP extends protection to data stored locally on devices and monitors user activities with sensitive information.",
          "options": [
            {"text": "Yes, comprehensive endpoint DLP", "points": 2, "coefficient": 3},
            {"text": "Partially deployed", "points": 1, "coefficient": 3},
            {"text": "No endpoint DLP", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft 365 Endpoint DLP", "Device monitoring", "Local file protection", "Activity tracking"],
          "category": "Endpoint Protection"
        }
      ]
    },
    "Device": {
      "weight": 0.17,
      "icon": "📱",
      "description": "Device security, management, compliance, and threat protection",
      "questions": [
        {
          "id": "device_1",
          "question": "Are Windows devices registered only in the cloud directory, hybrid mode, or only in AD?",
          "description": "Device registration in cloud directory provides each device with an identity for inclusion in conditional access policies and modern management.",
          "options": [
            {"text": "Only in cloud directory", "points": 2, "coefficient": 2},
            {"text": "Hybrid cloud and AD", "points": 1, "coefficient": 2},
            {"text": "Only in AD", "points": 0, "coefficient": 2}
          ],
          "examples": ["Azure AD joined", "Hybrid Azure AD join", "Device certificates", "Cloud device identity"],
          "category": "Device Registration"
        },
        {
          "id": "device_2",
          "question": "Are Windows PCs managed by a cloud MDM tool rather than internal tools?",
          "description": "Cloud-based device management reduces on-premises attack surface and enables modern management capabilities in Zero Trust architecture.",
          "options": [
            {"text": "Yes, fully cloud managed", "points": 2, "coefficient": 3},
            {"text": "Partially cloud managed", "points": 1, "coefficient": 3},
            {"text": "No cloud management", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft Intune", "Cloud-based policies", "Modern device management", "Endpoint Manager"],
          "category": "Device Management"
        },
        {
          "id": "device_3",
          "question": "Are mobile devices managed by a Mobile Device Management (MDM) solution?",
          "description": "Mobile device management ensures security compliance with organizational policies including security patches, encryption, and application control.",
          "options": [
            {"text": "Yes, comprehensive MDM", "points": 2, "coefficient": 2},
            {"text": "Partially managed", "points": 1, "coefficient": 2},
            {"text": "No MDM", "points": 0, "coefficient": 2}
          ],
          "examples": ["Mobile application management", "Device encryption policies", "App store restrictions", "Remote wipe capabilities"],
          "category": "Mobile Management"
        },
        {
          "id": "device_4",
          "question": "Is desktop security provided by an Endpoint Detection & Response (EDR) solution?",
          "description": "EDR provides comprehensive endpoint security with threat detection, investigation, and automated response capabilities for device protection.",
          "options": [
            {"text": "Yes, comprehensive EDR", "points": 2, "coefficient": 4},
            {"text": "Partially deployed", "points": 1, "coefficient": 4},
            {"text": "No EDR solution", "points": 0, "coefficient": 4}
          ],
          "examples": ["Microsoft Defender for Endpoint", "CrowdStrike Falcon", "SentinelOne", "Threat detection and response"],
          "category": "Endpoint Security"
        },
        {
          "id": "device_5",
          "question": "Is mobile device security provided by a Mobile Threat Defense (MTD) solution?",
          "description": "MTD provides mobile-specific threat protection addressing unique smartphone and tablet security challenges beyond traditional endpoint security.",
          "options": [
            {"text": "Yes, comprehensive MTD", "points": 2, "coefficient": 3},
            {"text": "Partially deployed", "points": 1, "coefficient": 3},
            {"text": "No MTD solution", "points": 0, "coefficient": 3}
          ],
          "examples": ["Mobile threat detection", "App risk assessment", "Network-based threats", "Mobile phishing protection"],
          "category": "Mobile Security"
        },
        {
          "id": "device_6",
          "question": "Do you assess the compliance status of devices during conditional access?",
          "description": "Device compliance assessment integrates with conditional access to ensure only healthy, secure devices can access organizational resources.",
          "options": [
            {"text": "Yes, for both EDR and MTD", "points": 2, "coefficient": 3},
            {"text": "Yes, for EDR or MTD", "points": 1, "coefficient": 3},
            {"text": "No compliance assessment", "points": 0, "coefficient": 3}
          ],
          "examples": ["Compliance policies", "Device health checks", "Conditional access integration", "Trust level assessment"],
          "category": "Compliance Assessment"
        },
        {
          "id": "device_7",
          "question": "Do you have a solution to ensure Windows workstation integrity based on hardware root of trust (TPM)?",
          "description": "TPM 2.0 provides hardware-based security anchor ensuring device integrity from boot-up and can be used as access conditions.",
          "options": [
            {"text": "Yes, with access conditions", "points": 1, "coefficient": 2},
            {"text": "No TPM implementation", "points": 0, "coefficient": 2}
          ],
          "examples": ["TPM 2.0 attestation", "Secure Boot", "BitLocker integration", "Hardware-based trust"],
          "category": "Hardware Security"
        },
        {
          "id": "device_8",
          "question": "Do you implement access control for personal devices (BYOD)?",
          "description": "BYOD policies enable secure access from personal devices while maintaining organizational security standards and user experience.",
          "options": [
            {"text": "Yes, comprehensive BYOD", "points": 1, "coefficient": 4},
            {"text": "No BYOD support", "points": 0, "coefficient": 4}
          ],
          "examples": ["App wrapping", "Personal/work profiles", "Selective wipe", "BYOD enrollment"],
          "category": "BYOD Management"
        },
        {
          "id": "device_9",
          "question": "Are you proactively updating the drivers and firmware of your devices?",
          "description": "Regular driver and firmware updates mitigate security vulnerabilities and maintain device security posture through automated processes.",
          "options": [
            {"text": "Yes, automated updates", "points": 1, "coefficient": 2},
            {"text": "No automated updates", "points": 0, "coefficient": 2}
          ],
          "examples": ["Windows Update for Business", "Driver update automation", "Firmware management", "Update deployment"],
          "category": "Update Management"
        },
        {
          "id": "device_10",
          "question": "Does your hardware delivery process ensure security from manufacturing to deployment?",
          "description": "Secure hardware delivery ensures device integrity from manufacturing through deployment with supply chain security controls.",
          "options": [
            {"text": "Yes, comprehensive security", "points": 2, "coefficient": 2},
            {"text": "For some devices only", "points": 1, "coefficient": 2},
            {"text": "No supply chain controls", "points": 0, "coefficient": 2}
          ],
          "examples": ["Secured-core PCs", "Supply chain verification", "Hardware attestation", "Trusted manufacturers"],
          "category": "Supply Chain Security"
        },
        {
          "id": "device_11",
          "question": "Do users need to use a VPN when they are off-site?",
          "description": "Zero Trust approach minimizes VPN dependency by securing applications directly and implementing conditional access for optimal performance.",
          "options": [
            {"text": "For particular uses only", "points": 2, "coefficient": 3},
            {"text": "For some applications", "points": 1, "coefficient": 3},
            {"text": "Yes, all the time", "points": 0, "coefficient": 3}
          ],
          "examples": ["Application-specific access", "Zero Trust Network Access", "Conditional access", "Split tunneling"],
          "category": "Remote Access"
        },
        {
          "id": "device_12",
          "question": "Do you use security and configuration baselines provided by security vendors/agencies?",
          "description": "Security baselines provide tested, standardized configurations rather than custom security templates for consistent device hardening.",
          "options": [
            {"text": "Yes, vendor baselines", "points": 2, "coefficient": 2},
            {"text": "Our own baselines", "points": 1, "coefficient": 2},
            {"text": "No baselines used", "points": 0, "coefficient": 2}
          ],
          "examples": ["Microsoft Security Baselines", "CIS Benchmarks", "NIST configurations", "Security Compliance Toolkit"],
          "category": "Configuration Management"
        }
      ]
    },
    "Network": {
      "weight": 0.15,
      "icon": "🌐",
      "description": "Network architecture, segmentation, encryption, and Zero Trust networking",
      "questions": [
        {
          "id": "network_1",
          "question": "Have you implemented forced tunneling with exceptions for specific privileged traffic?",
          "description": "Split tunneling approach balances security with performance by allowing trusted traffic direct access while maintaining protection for sensitive communications.",
          "options": [
            {"text": "Yes, comprehensive implementation", "points": 2, "coefficient": 3},
            {"text": "Partially implemented", "points": 1, "coefficient": 3},
            {"text": "No implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Office 365 optimization", "Split tunneling policies", "Traffic classification", "VPN exceptions"],
          "category": "Remote Access"
        },
        {
          "id": "network_2",
          "question": "Have you implemented internal network segmentation/micro-segmentation to isolate critical applications?",
          "description": "Network segmentation isolates sensitive resources and limits lateral movement within the network, essential for Zero Trust architecture.",
          "options": [
            {"text": "Yes, comprehensive segmentation", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No segmentation", "points": 0, "coefficient": 2}
          ],
          "examples": ["Micro-segmentation", "VLAN isolation", "Software-defined networking", "Application isolation"],
          "category": "Network Segmentation"
        },
        {
          "id": "network_3",
          "question": "Have you implemented network segmentation/micro-segmentation best practices for cloud applications?",
          "description": "Cloud network segmentation provides granular controls and reduces attack radius through software-defined perimeters and private connections.",
          "options": [
            {"text": "Yes, comprehensive segmentation", "points": 2, "coefficient": 3},
            {"text": "Partially implemented", "points": 1, "coefficient": 3},
            {"text": "No implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Virtual networks", "Private endpoints", "Network security groups", "Cloud isolation"],
          "category": "Cloud Networking"
        },
        {
          "id": "network_4",
          "question": "Have you deployed identity-based conditional access rather than network security-based edge protection?",
          "description": "Zero Trust approach prioritizes identity-based access control over traditional network perimeter security for dynamic application access.",
          "options": [
            {"text": "Yes, identity-based access", "points": 2, "coefficient": 4},
            {"text": "Partially implemented", "points": 1, "coefficient": 4},
            {"text": "No identity-based access", "points": 0, "coefficient": 4}
          ],
          "examples": ["Conditional access policies", "Identity-based controls", "Context-aware access", "Dynamic authorization"],
          "category": "Identity-Based Access"
        },
        {
          "id": "network_5",
          "question": "Do you have widespread encryption of communications for devices outside the organization?",
          "description": "End-to-end encryption protects data in transit across all communication channels, essential for Zero Trust networking.",
          "options": [
            {"text": "All traffic encrypted end-to-end", "points": 2, "coefficient": 3},
            {"text": "Most traffic encrypted", "points": 1, "coefficient": 3},
            {"text": "Only some traffic encrypted", "points": 0, "coefficient": 3}
          ],
          "examples": ["TLS 1.3 everywhere", "VPN encryption", "Application-layer encryption", "Certificate management"],
          "category": "Communication Encryption"
        },
        {
          "id": "network_6",
          "question": "Have you deployed a SIEM to consolidate events from cloud services and internal network?",
          "description": "Centralized security monitoring provides comprehensive visibility across hybrid cloud and network environments for transversal monitoring.",
          "options": [
            {"text": "Yes, comprehensive SIEM", "points": 2, "coefficient": 3},
            {"text": "Partially implemented", "points": 1, "coefficient": 3},
            {"text": "No SIEM implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft Sentinel", "Cross-cloud monitoring", "Network event correlation", "Unified visibility"],
          "category": "Security Monitoring"
        },
        {
          "id": "network_7",
          "question": "Have you improved the security posture of applications by moving them to the cloud?",
          "description": "Cloud migration enables modern security tools like CSPM and CWP while reducing on-premises attack surface and lateral movement risks.",
          "options": [
            {"text": "Yes, improved security posture", "points": 2, "coefficient": 4},
            {"text": "Partially migrated", "points": 1, "coefficient": 4},
            {"text": "No cloud migration", "points": 0, "coefficient": 4}
          ],
          "examples": ["Cloud-native security", "Reduced attack surface", "Modern protection tools", "Scalable security"],
          "category": "Cloud Migration"
        },
        {
          "id": "network_8",
          "question": "Have you followed network architecture best practices to host or deploy applications in the cloud?",
          "description": "Well-architected cloud networks provide security, performance, and compliance for migrated applications following established best practices.",
          "options": [
            {"text": "Yes, best practices implemented", "points": 2, "coefficient": 3},
            {"text": "Partially implemented", "points": 1, "coefficient": 3},
            {"text": "No best practices", "points": 0, "coefficient": 3}
          ],
          "examples": ["Well-Architected Framework", "Security by design", "Performance optimization", "Compliance controls"],
          "category": "Cloud Architecture"
        },
        {
          "id": "network_9",
          "question": "Can your employees work on-premises with simple Internet access only?",
          "description": "Zero Trust networking enables secure access from anywhere with just Internet connectivity, making the Internet the corporate network.",
          "options": [
            {"text": "Yes, Internet-only access", "points": 2, "coefficient": 2},
            {"text": "Currently being deployed", "points": 1, "coefficient": 2},
            {"text": "No, requires corporate network", "points": 0, "coefficient": 2}
          ],
          "examples": ["Zero Trust Network Access", "Internet as corporate network", "Application-specific access", "Cloud-first approach"],
          "category": "Flexible Access"
        }
      ]
    },
    "Visibility": {
      "weight": 0.12,
      "icon": "👁️",
      "description": "Security monitoring, threat detection, and analytics capabilities",
      "questions": [
        {
          "id": "visibility_1",
          "question": "Is a Security Information and Event Management (SIEM) system operational?",
          "description": "Centralized security event collection, correlation, and analysis from security tools and infrastructure components for comprehensive monitoring.",
          "options": [
            {"text": "Yes, comprehensive SIEM", "points": 2, "coefficient": 3},
            {"text": "Partially implemented", "points": 1, "coefficient": 3},
            {"text": "No SIEM system", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft Sentinel", "Splunk Enterprise Security", "IBM QRadar", "LogRhythm"],
          "category": "SIEM Platform"
        },
        {
          "id": "visibility_2",
          "question": "Are Security Orchestration, Automation and Response (SOAR) capabilities implemented?",
          "description": "Automated security processes and orchestrated response workflows improve incident response speed and consistency across security tools.",
          "options": [
            {"text": "Yes, comprehensive SOAR", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No SOAR capabilities", "points": 0, "coefficient": 2}
          ],
          "examples": ["Automated playbooks", "Response orchestration", "Workflow automation", "Tool integration"],
          "category": "Security Orchestration"
        },
        {
          "id": "visibility_3",
          "question": "Is User and Entity Behavior Analytics (UEBA) implemented?",
          "description": "Advanced behavioral analytics detect anomalous activities indicating compromised accounts or insider threats through machine learning.",
          "options": [
            {"text": "Yes, comprehensive UEBA", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No UEBA implementation", "points": 0, "coefficient": 2}
          ],
          "examples": ["Behavioral baselines", "Anomaly detection", "Risk scoring", "Entity profiling"],
          "category": "Behavioral Analytics"
        },
        {
          "id": "visibility_4",
          "question": "Are threat intelligence feeds integrated with your security monitoring?",
          "description": "External threat intelligence integration enhances detection capabilities with current threat indicators and contextual information.",
          "options": [
            {"text": "Yes, comprehensive integration", "points": 2, "coefficient": 2},
            {"text": "Partially integrated", "points": 1, "coefficient": 2},
            {"text": "No threat intelligence", "points": 0, "coefficient": 2}
          ],
          "examples": ["Threat intelligence feeds", "IoC integration", "Contextual enrichment", "Attribution analysis"],
          "category": "Threat Intelligence"
        },
        {
          "id": "visibility_5",
          "question": "Are proactive threat hunting activities conducted regularly?",
          "description": "Hypothesis-driven security investigations proactively search for advanced threats that evade automated detection systems.",
          "options": [
            {"text": "Yes, regular hunting", "points": 2, "coefficient": 3},
            {"text": "Occasionally conducted", "points": 1, "coefficient": 3},
            {"text": "No threat hunting", "points": 0, "coefficient": 3}
          ],
          "examples": ["Dedicated hunting teams", "Hunt hypotheses", "Advanced analytics", "Proactive investigations"],
          "category": "Threat Hunting"
        },
        {
          "id": "visibility_6",
          "question": "Is real-time security monitoring and alerting implemented?",
          "description": "Real-time security monitoring with immediate threat notification and appropriate escalation procedures for rapid response.",
          "options": [
            {"text": "Yes, comprehensive monitoring", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No real-time monitoring", "points": 0, "coefficient": 2}
          ],
          "examples": ["24x7 monitoring", "Real-time dashboards", "Alert management", "SLA-based escalation"],
          "category": "Real-time Monitoring"
        },
        {
          "id": "visibility_7",
          "question": "What percentage of your systems send logs to your SIEM?",
          "description": "Comprehensive log collection coverage ensures complete security visibility across systems and applications for effective monitoring.",
          "options": [
            {"text": "90-100% of systems", "points": 3, "coefficient": 2},
            {"text": "70-89% of systems", "points": 2, "coefficient": 2},
            {"text": "50-69% of systems", "points": 1, "coefficient": 2},
            {"text": "Less than 50%", "points": 0, "coefficient": 2}
          ],
          "examples": ["Universal log collection", "Agent deployment", "API integration", "Cloud log aggregation"],
          "category": "Log Coverage"
        },
        {
          "id": "visibility_8",
          "question": "Are security metrics reported to leadership regularly?",
          "description": "Regular reporting of security metrics and KPIs to leadership demonstrates security effectiveness and drives strategic decisions.",
          "options": [
            {"text": "Yes, comprehensive reporting", "points": 2, "coefficient": 2},
            {"text": "Basic reporting only", "points": 1, "coefficient": 2},
            {"text": "No regular reporting", "points": 0, "coefficient": 2}
          ],
          "examples": ["Executive dashboards", "Security KPIs", "Risk metrics", "Trend analysis"],
          "category": "Security Reporting"
        }
      ]
    },
    "Application": {
      "weight": 0.12,
      "icon": "💻",
      "description": "Application security, development practices, and workload protection",
      "questions": [
        {
          "id": "application_1",
          "question": "Have you implemented SSO and conditional access control for your SaaS or cloud-hosted applications?",
          "description": "Centralized access control for cloud applications enables consistent policy enforcement and user experience across the application portfolio.",
          "options": [
            {"text": "Yes, for almost all applications", "points": 3, "coefficient": 3},
            {"text": "Yes, for the majority", "points": 2, "coefficient": 3},
            {"text": "Yes, for some applications", "points": 1, "coefficient": 3},
            {"text": "No implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Application gallery integration", "SAML/OIDC protocols", "Custom connectors", "Cloud app proxy"],
          "category": "SaaS Integration"
        },
        {
          "id": "application_2",
          "question": "Have you made your on-premises applications accessible from the Internet with SSO and conditional access?",
          "description": "Application proxy and reverse proxy solutions enable Zero Trust access to legacy applications without VPN dependency.",
          "options": [
            {"text": "Yes, for almost all applications", "points": 3, "coefficient": 3},
            {"text": "Yes, for the majority", "points": 2, "coefficient": 3},
            {"text": "Yes, for some applications", "points": 1, "coefficient": 3},
            {"text": "No implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Application Proxy", "Reverse proxy solutions", "CASB integration", "Legacy app publishing"],
          "category": "Legacy Applications"
        },
        {
          "id": "application_3",
          "question": "Have you deployed SaaS application discovery and authorization to mitigate Shadow IT risks?",
          "description": "Cloud app discovery and risk assessment prevent unauthorized application usage and data exposure through comprehensive visibility.",
          "options": [
            {"text": "Yes, for most applications", "points": 2, "coefficient": 2},
            {"text": "Yes, for some applications", "points": 1, "coefficient": 2},
            {"text": "No implementation", "points": 0, "coefficient": 2}
          ],
          "examples": ["Cloud Discovery", "App risk scoring", "Usage analytics", "Shadow IT detection"],
          "category": "Shadow IT Management"
        },
        {
          "id": "application_4",
          "question": "Do you use a CASB solution for threat protection of authorized SaaS applications?",
          "description": "Cloud Access Security Broker provides real-time protection and monitoring for sanctioned cloud applications with threat detection.",
          "options": [
            {"text": "Yes, for almost all applications", "points": 3, "coefficient": 2},
            {"text": "Yes, for the majority", "points": 2, "coefficient": 2},
            {"text": "Yes, for some applications", "points": 1, "coefficient": 2},
            {"text": "No CASB implementation", "points": 0, "coefficient": 2}
          ],
          "examples": ["Microsoft Defender for Cloud Apps", "Session control", "Threat protection", "Activity monitoring"],
          "category": "Cloud Security"
        },
        {
          "id": "application_5",
          "question": "Do you use a CASB solution for threat protection of your PaaS and IaaS applications?",
          "description": "CASB integration with cloud platform APIs provides comprehensive protection for platform services and infrastructure applications.",
          "options": [
            {"text": "Yes, for most platforms", "points": 2, "coefficient": 2},
            {"text": "Yes, for some platforms", "points": 1, "coefficient": 2},
            {"text": "No implementation", "points": 0, "coefficient": 2}
          ],
          "examples": ["API integration", "Cloud platform monitoring", "Multi-cloud protection", "Real-time analysis"],
          "category": "Platform Security"
        },
        {
          "id": "application_6",
          "question": "Have you integrated your CASB solution with a SIEM/SOAR monitoring solution?",
          "description": "CASB integration with security operations provides automated response workflows and consolidated visibility for threat management.",
          "options": [
            {"text": "Yes, fully integrated", "points": 1, "coefficient": 2},
            {"text": "No integration", "points": 0, "coefficient": 2}
          ],
          "examples": ["SIEM integration", "Alert forwarding", "Automated workflows", "Consolidated monitoring"],
          "category": "Security Operations"
        },
        {
          "id": "application_7",
          "question": "Have you implemented a secure DevSecOps development environment for your PaaS applications?",
          "description": "Security integration throughout development lifecycle ensures applications are built securely using shift-left security practices.",
          "options": [
            {"text": "Yes, comprehensive DevSecOps", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No DevSecOps", "points": 0, "coefficient": 2}
          ],
          "examples": ["CI/CD security integration", "Automated testing", "Security gates", "Secure by design"],
          "category": "Secure Development"
        },
        {
          "id": "application_8",
          "question": "Have you implemented vulnerability checking and dependency analysis to prevent supply chain attacks?",
          "description": "Source code analysis and dependency scanning prevent supply chain attacks through comprehensive vulnerability identification.",
          "options": [
            {"text": "Yes, comprehensive scanning", "points": 2, "coefficient": 2},
            {"text": "Partially implemented", "points": 1, "coefficient": 2},
            {"text": "No scanning", "points": 0, "coefficient": 2}
          ],
          "examples": ["SAST/DAST tools", "Dependency scanning", "Container scanning", "Supply chain analysis"],
          "category": "Vulnerability Management"
        },
        {
          "id": "application_9",
          "question": "Is a security and Zero Trust team involved in the architecture phases of internal applications?",
          "description": "Security-by-design ensures applications integrate properly with Zero Trust principles and security controls from inception.",
          "options": [
            {"text": "Yes, comprehensive involvement", "points": 2, "coefficient": 4},
            {"text": "Partially involved", "points": 1, "coefficient": 4},
            {"text": "No security involvement", "points": 0, "coefficient": 4}
          ],
          "examples": ["Architecture reviews", "Security requirements", "Threat modeling", "Design consultations"],
          "category": "Security Architecture"
        },
        {
          "id": "application_10",
          "question": "Have you deployed CSPM and CWPP solutions for application security across cloud and on-premise environments?",
          "description": "Cloud security posture management and workload protection provide continuous security assessment and threat detection.",
          "options": [
            {"text": "Yes, for almost all environments", "points": 3, "coefficient": 3},
            {"text": "Yes, for the majority", "points": 2, "coefficient": 3},
            {"text": "Yes, for some environments", "points": 1, "coefficient": 3},
            {"text": "No implementation", "points": 0, "coefficient": 3}
          ],
          "examples": ["Microsoft Defender for Cloud", "Prisma Cloud", "Aqua Security", "Multi-cloud protection"],
          "category": "Workload Protection"
        },
        {
          "id": "application_11",
          "question": "Have you published a policy for managing secrets in cloud and on-premises applications?",
          "description": "Centralized secret management with proper access controls prevents credential exposure and enables comprehensive audit trails.",
          "options": [
            {"text": "Yes, comprehensive secret management", "points": 2, "coefficient": 4},
            {"text": "Partially implemented", "points": 1, "coefficient": 4},
            {"text": "No secret management", "points": 0, "coefficient": 4}
          ],
          "examples": ["Azure Key Vault", "HashiCorp Vault", "Secret rotation", "Least privilege access"],
          "category": "Secret Management"
        },
        {
          "id": "application_12",
          "question": "Do you consider the target application or service in your access control policies?",
          "description": "Application-specific access policies enable fine-grained control based on application sensitivity and risk levels.",
          "options": [
            {"text": "Yes, for almost all applications", "points": 3, "coefficient": 3},
            {"text": "Yes, for the majority", "points": 2, "coefficient": 3},
            {"text": "Yes, for some applications", "points": 1, "coefficient": 3},
            {"text": "No application-specific policies", "points": 0, "coefficient": 3}
          ],
          "examples": ["Conditional access per app", "App-based policies", "Risk-based access", "Application targeting"],
          "category": "Access Control"
        }
      ]
    },
    "SecurityOps": {
      "weight": 0.08,
      "icon": "🛡️",
      "description": "Security operations center maturity and operational effectiveness",
      "questions": [
        {
          "id": "secops_1",
          "question": "Is a 24x7 Security Operations Center (SOC) operational?",
          "description": "Continuous security monitoring and incident response capabilities with dedicated analysts and defined escalation procedures.",
          "options": [
            {"text": "Yes, comprehensive 24x7 SOC", "points": 3, "coefficient": 3},
            {"text": "Business hours SOC", "points": 2, "coefficient": 3},
            {"text": "Limited SOC operations", "points": 1, "coefficient": 3},
            {"text": "No SOC", "points": 0, "coefficient": 3}
          ],
          "examples": ["Internal SOC team", "Managed SOC services", "Hybrid SOC model", "Follow-the-sun coverage"],
          "category": "SOC Operations"
        },
        {
          "id": "secops_2",
          "question": "Are SOC processes documented and standardized?",
          "description": "Formal documentation and standardization of security operations procedures for consistent and effective incident response.",
          "options": [
            {"text": "Yes, comprehensive documentation", "points": 2, "coefficient": 2},
            {"text": "Partially documented", "points": 1, "coefficient": 2},
            {"text": "No standardized processes", "points": 0, "coefficient": 2}
          ],
          "examples": ["Standard Operating Procedures", "Incident response playbooks", "Escalation procedures", "Training materials"],
          "category": "Process Standardization"
        },
        {
          "id": "secops_3",
          "question": "Is threat detection automated with low false positives?",
          "description": "Automated threat detection systems with tuned rules and machine learning to minimize false positives and alert fatigue.",
          "options": [
            {"text": "Yes, optimized automation", "points": 2, "coefficient": 3},
            {"text": "Basic automation", "points": 1, "coefficient": 3},
            {"text": "Manual detection only", "points": 0, "coefficient": 3}
          ],
          "examples": ["ML-based detection", "Rule optimization", "Behavioral analysis", "Tuned alerting"],
          "category": "Automated Detection"
        },
        {
          "id": "secops_4",
          "question": "Are incident response times measured and optimized?",
          "description": "Systematic measurement and continuous optimization of incident response metrics including MTTD and MTTR.",
          "options": [
            {"text": "Yes, comprehensive metrics", "points": 2, "coefficient": 2},
            {"text": "Basic measurements", "points": 1, "coefficient": 2},
            {"text": "No measurements", "points": 0, "coefficient": 2}
          ],
          "examples": ["Mean Time to Detect", "Mean Time to Respond", "SLA monitoring", "Performance dashboards"],
          "category": "Response Metrics"
        },
        {
          "id": "secops_5",
          "question": "Is security orchestration implemented across tools?",
          "description": "Orchestrated security workflows coordinate responses across multiple security tools for efficient incident handling.",
          "options": [
            {"text": "Yes, comprehensive orchestration", "points": 2, "coefficient": 2},
            {"text": "Limited orchestration", "points": 1, "coefficient": 2},
            {"text": "No orchestration", "points": 0, "coefficient": 2}
          ],
          "examples": ["SOAR platforms", "Workflow automation", "Tool integration", "Response coordination"],
          "category": "Security Orchestration"
        },
        {
          "id": "secops_6",
          "question": "Are threat intelligence capabilities integrated into SOC operations?",
          "description": "Threat intelligence integration enhances detection, investigation, and response with contextual threat information.",
          "options": [
            {"text": "Yes, comprehensive integration", "points": 2, "coefficient": 2},
            {"text": "Basic integration", "points": 1, "coefficient": 2},
            {"text": "No threat intelligence", "points": 0, "coefficient": 2}
          ],
          "examples": ["Threat intelligence platforms", "IoC management", "Contextual enrichment", "Attribution analysis"],
          "category": "Threat Intelligence"
        },
        {
          "id": "secops_7",
          "question": "Are security metrics reported to leadership regularly?",
          "description": "Regular reporting of security metrics and KPIs to leadership demonstrates security effectiveness and drives investment.",
          "options": [
            {"text": "Yes, comprehensive reporting", "points": 2, "coefficient": 2},
            {"text": "Basic reporting", "points": 1, "coefficient": 2},
            {"text": "No regular reporting", "points": 0, "coefficient": 2}
          ],
          "examples": ["Executive dashboards", "Security KPI reporting", "Risk metrics", "Trend analysis"],
          "category": "Security Reporting"
        },
        {
          "id": "secops_8",
          "question": "Is proactive threat hunting conducted regularly by the SOC?",
          "description": "Systematic threat hunting activities identify advanced threats that evade automated detection systems.",
          "options": [
            {"text": "Yes, regular hunting program", "points": 2, "coefficient": 3},
            {"text": "Occasional hunting", "points": 1, "coefficient": 3},
            {"text": "No threat hunting", "points": 0, "coefficient": 3}
          ],
          "examples": ["Dedicated hunting teams", "Hunt hypotheses", "Advanced analytics", "Proactive investigations"],
          "category": "Threat Hunting"
        }
      ]
    },
    "Automation": {
      "weight": 0.06,
      "icon": "🤖",
      "description": "Security automation, orchestration, and process optimization",
      "questions": [
        {
          "id": "automation_1",
          "question": "Are security policies automatically enforced across all systems?",
          "description": "Automated enforcement of security policies ensures consistent application without manual intervention across the infrastructure.",
          "options": [
            {"text": "Yes, comprehensive automation", "points": 2, "coefficient": 3},
            {"text": "Partially automated", "points": 1, "coefficient": 3},
            {"text": "Manual enforcement only", "points": 0, "coefficient": 3}
          ],
          "examples": ["Policy as code", "Configuration management", "Compliance automation", "Automated remediation"],
          "category": "Policy Automation"
        },
        {
          "id": "automation_2",
          "question": "Are incident response processes automated?",
          "description": "Automation of incident response workflows including detection, classification, containment, and initial response actions.",
          "options": [
            {"text": "Yes, comprehensive automation", "points": 2, "coefficient": 2},
            {"text": "Partially automated", "points": 1, "coefficient": 2},
            {"text": "Manual processes only", "points": 0, "coefficient": 2}
          ],
          "examples": ["Automated incident workflows", "Response orchestration", "Notification automation", "Escalation procedures"],
          "category": "Incident Automation"
        },
        {
          "id": "automation_3",
          "question": "Are security remediation actions automated?",
          "description": "Automated remediation capabilities for common security issues including patching, blocking, and system quarantine.",
          "options": [
            {"text": "Yes, comprehensive remediation", "points": 2, "coefficient": 2},
            {"text": "Limited automation", "points": 1, "coefficient": 2},
            {"text": "Manual remediation only", "points": 0, "coefficient": 2}
          ],
          "examples": ["Automated patch management", "Threat blocking", "System isolation", "Vulnerability remediation"],
          "category": "Automated Remediation"
        },
        {
          "id": "automation_4",
          "question": "Are compliance checks and reporting automated?",
          "description": "Automated compliance monitoring and reporting systems for continuous adherence to policies and regulations.",
          "options": [
            {"text": "Yes, comprehensive automation", "points": 2, "coefficient": 2},
            {"text": "Partially automated", "points": 1, "coefficient": 2},
            {"text": "Manual compliance checks", "points": 0, "coefficient": 2}
          ],
          "examples": ["Compliance dashboards", "Automated auditing", "Regulatory reporting", "Control testing"],
          "category": "Compliance Automation"
        },
        {
          "id": "automation_5",
          "question": "Are security tools integrated for automated data sharing?",
          "description": "API-based integration between security tools enables automated data sharing and threat intelligence correlation.",
          "options": [
            {"text": "Yes, comprehensive integration", "points": 2, "coefficient": 2},
            {"text": "Limited integration", "points": 1, "coefficient": 2},
            {"text": "No tool integration", "points": 0, "coefficient": 2}
          ],
          "examples": ["Security tool APIs", "Data connectors", "Threat intelligence sharing", "Cross-platform integration"],
          "category": "Tool Integration"
        },
        {
          "id": "automation_6",
          "question": "Are access decisions automated based on risk scoring?",
          "description": "Automated access control decisions using risk scoring, policy engines, and contextual factors for dynamic authorization.",
          "options": [
            {"text": "Yes, comprehensive automation", "points": 2, "coefficient": 3},
            {"text": "Partially automated", "points": 1, "coefficient": 3},
            {"text": "Manual access decisions", "points": 0, "coefficient": 3}
          ],
          "examples": ["Risk-based access control", "Dynamic authorization", "Policy decision points", "Context-aware access"],
          "category": "Access Automation"
        }
      ]
    },
    "TPRM": {
      "weight": 0.04,
      "icon": "🤝",
      "description": "Third-party risk management and vendor security oversight",
      "questions": [
        {
          "id": "tprm_1",
          "question": "Is formal third-party risk assessment conducted before vendor onboarding?",
          "description": "Systematic evaluation of vendor security posture including questionnaires, assessments, and risk ratings before engagement.",
          "options": [
            {"text": "Yes, comprehensive assessment", "points": 2, "coefficient": 3},
            {"text": "Basic assessment only", "points": 1, "coefficient": 3},
            {"text": "No formal assessment", "points": 0, "coefficient": 3}
          ],
          "examples": ["Security questionnaires", "Vendor risk assessments", "Third-party audits", "Security scorecards"],
          "category": "Vendor Assessment"
        },
        {
          "id": "tprm_2",
          "question": "Is continuous monitoring of vendor security implemented?",
          "description": "Ongoing monitoring of vendor security posture through security ratings, threat intelligence, and automated monitoring tools.",
          "options": [
            {"text": "Yes, continuous monitoring", "points": 2, "coefficient": 2},
            {"text": "Periodic monitoring", "points": 1, "coefficient": 2},
            {"text": "No ongoing monitoring", "points": 0, "coefficient": 2}
          ],
          "examples": ["Security rating services", "Monitoring platforms", "Vendor threat intelligence", "Risk dashboards"],
          "category": "Continuous Monitoring"
        },
        {
          "id": "tprm_3",
          "question": "Are contractual security requirements enforced with vendors?",
          "description": "Formal security requirements in vendor contracts including security standards, incident notification, and audit rights.",
          "options": [
            {"text": "Yes, comprehensive requirements", "points": 2, "coefficient": 2},
            {"text": "Basic requirements only", "points": 1, "coefficient": 2},
            {"text": "No contractual security", "points": 0, "coefficient": 2}
          ],
          "examples": ["Security contract clauses", "SLA requirements", "Audit rights", "Incident notification"],
          "category": "Contract Security"
        },
        {
          "id": "tprm_4",
          "question": "Is vendor system access monitored and controlled?",
          "description": "Strict controls and monitoring for vendor access to organizational systems including privileged access management.",
          "options": [
            {"text": "Yes, comprehensive controls", "points": 2, "coefficient": 2},
            {"text": "Basic access controls", "points": 1, "coefficient": 2},
            {"text": "No access controls", "points": 0, "coefficient": 2}
          ],
          "examples": ["Vendor access management", "Privileged access controls", "Session monitoring", "Time-limited access"],
          "category": "Access Control"
        },
        {
          "id": "tprm_5",
          "question": "Are fourth-party (vendor's vendor) risks evaluated?",
          "description": "Assessment of extended supply chain risks including vendors' own suppliers and service providers.",
          "options": [
            {"text": "Yes, comprehensive evaluation", "points": 2, "coefficient": 2},
            {"text": "Limited evaluation", "points": 1, "coefficient": 2},
            {"text": "No fourth-party assessment", "points": 0, "coefficient": 2}
          ],
          "examples": ["Supply chain mapping", "Fourth-party assessments", "Extended due diligence", "Risk cascading"],
          "category": "Supply Chain Risk"
        }
      ]
    },
    "Framework": {
      "weight": 0.04,
      "icon": "📋",
      "description": "Framework alignment, compliance, and governance standards",
      "questions": [
        {
          "id": "framework_1",
          "question": "Is your organization aligned with established cybersecurity frameworks?",
          "description": "Implementation of cybersecurity frameworks like NIST CSF core functions (Identify, Protect, Detect, Respond, Recover) with appropriate controls.",
          "options": [
            {"text": "Yes, comprehensive alignment", "points": 2, "coefficient": 3},
            {"text": "Partial alignment", "points": 1, "coefficient": 3},
            {"text": "No framework alignment", "points": 0, "coefficient": 3}
          ],
          "examples": ["NIST Cybersecurity Framework", "ISO 27001", "Framework implementation", "Maturity assessment"],
          "category": "Framework Alignment"
        },
        {
          "id": "framework_2",
          "question": "Is Continuous Threat Exposure Management (CTEM) implemented?",
          "description": "Systematic and continuous assessment of threat exposure through discovery, prioritization, validation, and mobilization.",
          "options": [
            {"text": "Yes, comprehensive CTEM", "points": 2, "coefficient": 2},
            {"text": "Partial implementation", "points": 1, "coefficient": 2},
            {"text": "No CTEM program", "points": 0, "coefficient": 2}
          ],
          "examples": ["Threat exposure platforms", "Continuous assessment", "Risk quantification", "Exposure validation"],
          "category": "Threat Exposure"
        },
        {
          "id": "framework_3",
          "question": "Are security mesh architecture principles adopted?",
          "description": "Distributed security architecture with embedded security capabilities and centralized policy orchestration.",
          "options": [
            {"text": "Yes, comprehensive adoption", "points": 2, "coefficient": 2},
            {"text": "Partial adoption", "points": 1, "coefficient": 2},
            {"text": "No security mesh", "points": 0, "coefficient": 2}
          ],
          "examples": ["Distributed security controls", "Policy orchestration", "Security service mesh", "Decentralized enforcement"],
          "category": "Security Architecture"
        },
        {
          "id": "framework_4",
          "question": "Is your organization compliant with relevant regulatory frameworks?",
          "description": "Compliance with applicable regulations such as GDPR, HIPAA, PCI DSS, SOX, and industry-specific standards.",
          "options": [
            {"text": "Yes, full compliance", "points": 2, "coefficient": 2},
            {"text": "Partial compliance", "points": 1, "coefficient": 2},
            {"text": "No compliance program", "points": 0, "coefficient": 2}
          ],
          "examples": ["GDPR compliance", "HIPAA safeguards", "PCI DSS certification", "SOX controls"],
          "category": "Regulatory Compliance"
        },
        {
          "id": "framework_5",
          "question": "Are security policies regularly reviewed and updated?",
          "description": "Formal review cycles for security policies to ensure they remain current, relevant, and aligned with business needs.",
          "options": [
            {"text": "Yes, regular reviews", "points": 2, "coefficient": 2},
            {"text": "Occasional reviews", "points": 1, "coefficient": 2},
            {"text": "No regular reviews", "points": 0, "coefficient": 2}
          ],
          "examples": ["Policy review schedules", "Update procedures", "Version control", "Stakeholder approval"],
          "category": "Policy Management"
        }
      ]
    }
  },
  "maturityLevels": [
    {"range": "0-20", "level": "Critical", "color": "#dc3545", "description": "Critical Risk - Immediate attention required"},
    {"range": "21-40", "level": "High", "color": "#fd7e14", "description": "High Risk - Priority improvements needed"},
    {"range": "41-60", "level": "Medium", "color": "#ffc107", "description": "Medium Risk - Structured improvements recommended"},
    {"range": "61-80", "level": "Low", "color": "#28a745", "description": "Low Risk - Good security posture"},
    {"range": "81-100", "level": "Very Low", "color": "#155724", "description": "Very Low Risk - Advanced security posture"}
  ]
};

// Application State
let appState = {
  currentSection: 'intro',
  companyInfo: {},
  currentPillarIndex: 0,
  currentQuestionIndex: 0,
  answers: {},
  skippedQuestions: new Set(),
  results: {},
  allPillars: Object.keys(assessmentData.pillars) // All 10 pillars are included
};

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', function() {
  console.log('Zero Trust Assessment Platform loaded');
  initializeApp();
});

function initializeApp() {
  showSection('intro');
  setupAllEventListeners();
  loadSavedProgress();
}

function setupAllEventListeners() {
  // Start Assessment Button
  const startBtn = document.getElementById('startAssessmentBtn');
  if (startBtn) {
    startBtn.addEventListener('click', function(e) {
      e.preventDefault();
      showSection('company');
    });
  }

  // Company form
  const companyForm = document.getElementById('companyForm');
  if (companyForm) {
    companyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleCompanySubmit();
    });
  }

  // Navigation buttons
  setupButton('backToIntroBtn', () => showSection('intro'));
  setupButton('prevQuestionBtn', previousQuestion);
  setupButton('nextQuestionBtn', nextQuestion);
  setupButton('skipQuestionBtn', skipCurrentQuestion);
  setupButton('exportResultsBtn', exportResults);
  setupButton('exportPDFBtn', exportPDF);
  setupButton('startNewAssessmentBtn', resetAssessment);
}

function setupButton(id, handler) {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      handler();
    });
  }
}

function showSection(sectionName) {
  // Hide all sections
  const allSections = document.querySelectorAll('.section');
  allSections.forEach(section => section.classList.remove('active'));
  
  // Show target section
  const targetSection = document.getElementById(sectionName + 'Section');
  if (targetSection) {
    targetSection.classList.add('active');
    appState.currentSection = sectionName;
    updateProgressBar();
  }
}

function updateProgressBar() {
  const progressContainer = document.getElementById('progressContainer');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');

  const sections = ['intro', 'company', 'assessment', 'results'];
  const currentIndex = sections.indexOf(appState.currentSection);

  if (currentIndex > 0) {
    if (progressContainer) progressContainer.style.display = 'block';
    const progress = (currentIndex / (sections.length - 1)) * 100;
    if (progressFill) progressFill.style.width = progress + '%';
    if (progressText) progressText.textContent = `Step ${currentIndex} of ${sections.length - 1}`;
  } else {
    if (progressContainer) progressContainer.style.display = 'none';
  }
}

function handleCompanySubmit() {
  const size = document.getElementById('companySize').value;
  const industry = document.getElementById('industry').value;
  const cloudPlatform = document.getElementById('cloudPlatform').value;
  
  if (!size || !industry) {
    alert('Please fill in all required fields (Company Size and Industry).');
    return;
  }
  
  appState.companyInfo = {
    size: size,
    industry: industry,
    cloudPlatform: cloudPlatform || 'Not specified'
  };
  
  // Start assessment with all 10 pillars
  startAssessment();
}

function startAssessment() {
  appState.currentPillarIndex = 0;
  appState.currentQuestionIndex = 0;
  
  showSection('assessment');
  setupAssessmentView();
  showCurrentQuestion();
}

function setupAssessmentView() {
  setupPillarNavigation();
}

function setupPillarNavigation() {
  const nav = document.getElementById('pillarNavigation');
  if (!nav) return;
  
  nav.innerHTML = '';
  
  appState.allPillars.forEach((pillarName, index) => {
    const pillar = assessmentData.pillars[pillarName];
    const answered = getAnsweredCount(pillarName);
    const total = pillar.questions.length;
    
    const item = document.createElement('div');
    item.className = `pillar-nav-item ${index === appState.currentPillarIndex ? 'current' : ''} ${answered === total ? 'completed' : ''}`;
    
    item.innerHTML = `
      <span class="pillar-nav-icon">${pillar.icon}</span>
      <span class="pillar-nav-name">${pillarName}</span>
      <span class="pillar-nav-progress">${answered}/${total}</span>
      <span class="pillar-nav-status"></span>
    `;
    
    item.addEventListener('click', () => jumpToPillar(index));
    nav.appendChild(item);
  });
}

function getAnsweredCount(pillarName) {
  const pillar = assessmentData.pillars[pillarName];
  return pillar.questions.filter(q => appState.answers[q.id] !== undefined).length;
}

function jumpToPillar(index) {
  appState.currentPillarIndex = index;
  appState.currentQuestionIndex = 0;
  showCurrentQuestion();
}

function showCurrentQuestion() {
  const pillarName = appState.allPillars[appState.currentPillarIndex];
  const pillar = assessmentData.pillars[pillarName];
  const question = pillar.questions[appState.currentQuestionIndex];
  
  // Update header
  const title = document.getElementById('currentPillarTitle');
  if (title) title.innerHTML = `${pillar.icon} ${pillarName} <span class="weight-indicator">(${Math.round(pillar.weight * 100)}% weight)</span>`;
  
  // Update progress
  const counter = document.getElementById('questionCounter');
  if (counter) counter.textContent = `Question ${appState.currentQuestionIndex + 1} of ${pillar.questions.length}`;
  
  const progress = document.getElementById('pillarProgress');
  if (progress) progress.textContent = pillarName;
  
  // Update question
  const qTitle = document.getElementById('questionTitle');
  if (qTitle) qTitle.textContent = question.question;
  
  const qDesc = document.getElementById('questionDescription');
  if (qDesc) qDesc.textContent = question.description;
  
  // Update examples
  const examples = document.getElementById('examplesList');
  if (examples) {
    examples.innerHTML = '';
    question.examples.forEach(example => {
      const li = document.createElement('li');
      li.textContent = example;
      examples.appendChild(li);
    });
  }
  
  // Update category
  const category = document.getElementById('questionCategory');
  if (category) category.textContent = question.category;
  
  // Update coefficient info
  const coefficient = document.getElementById('questionCoefficient');
  if (coefficient) coefficient.textContent = question.options[0]?.coefficient || 1;
  
  // Create answer options
  createAnswerOptions(question);
  
  // Update buttons
  updateQuestionButtons();
  
  // Update pillar navigation
  setupPillarNavigation();
  
  // Save progress
  saveProgress();
}

function createAnswerOptions(question) {
  const container = document.getElementById('answerOptions');
  if (!container) return;
  
  container.innerHTML = '';
  
  const isSkipped = appState.skippedQuestions.has(question.id);
  
  question.options.forEach((option, index) => {
    const optionEl = document.createElement('div');
    optionEl.className = `answer-option ${appState.answers[question.id] === index ? 'selected' : ''} ${isSkipped ? 'skipped' : ''}`;
    
    const calculatedScore = option.points * option.coefficient;
    
    optionEl.innerHTML = `
      <input type="radio" name="answer_${question.id}" value="${index}" ${appState.answers[question.id] === index ? 'checked' : ''}>
      <div class="answer-content">
        <div class="answer-title">
          ${option.text}
          <span class="answer-points">${calculatedScore} pts (${option.points}×${option.coefficient})</span>
        </div>
      </div>
    `;
    
    optionEl.addEventListener('click', () => selectAnswer(question.id, index));
    container.appendChild(optionEl);
  });
  
  if (isSkipped) {
    const skipped = document.createElement('div');
    skipped.className = 'skipped-indicator';
    skipped.textContent = '⏭️ Question Skipped - Can be answered later';
    container.appendChild(skipped);
  }
}

function selectAnswer(questionId, optionIndex) {
  appState.answers[questionId] = optionIndex;
  appState.skippedQuestions.delete(questionId);
  
  // Update UI
  document.querySelectorAll('.answer-option').forEach(opt => {
    opt.classList.remove('selected', 'skipped');
  });
  
  document.querySelectorAll('.answer-option').forEach((opt, index) => {
    if (index === optionIndex) {
      opt.classList.add('selected');
      const radio = opt.querySelector('input');
      if (radio) radio.checked = true;
    }
  });
  
  updateQuestionButtons();
  saveProgress();
}

function skipCurrentQuestion() {
  const pillarName = appState.allPillars[appState.currentPillarIndex];
  const pillar = assessmentData.pillars[pillarName];
  const question = pillar.questions[appState.currentQuestionIndex];
  
  appState.skippedQuestions.add(question.id);
  delete appState.answers[question.id];
  
  createAnswerOptions(question);
  updateQuestionButtons();
  saveProgress();
}

function updateQuestionButtons() {
  const prevBtn = document.getElementById('prevQuestionBtn');
  const nextBtn = document.getElementById('nextQuestionBtn');
  const skipBtn = document.getElementById('skipQuestionBtn');
  
  if (!prevBtn || !nextBtn || !skipBtn) return;
  
  const pillarName = appState.allPillars[appState.currentPillarIndex];
  const pillar = assessmentData.pillars[pillarName];
  const question = pillar.questions[appState.currentQuestionIndex];
  
  // Previous button
  prevBtn.disabled = appState.currentPillarIndex === 0 && appState.currentQuestionIndex === 0;
  
  // Next/Skip buttons
  const hasAnswer = appState.answers[question.id] !== undefined;
  const isSkipped = appState.skippedQuestions.has(question.id);
  
  nextBtn.disabled = !hasAnswer && !isSkipped;
  skipBtn.disabled = isSkipped;
  skipBtn.textContent = isSkipped ? 'Question Skipped' : 'Skip Question';
  
  // Check if last question
  const isLastPillar = appState.currentPillarIndex === appState.allPillars.length - 1;
  const isLastQuestion = appState.currentQuestionIndex === pillar.questions.length - 1;
  
  nextBtn.textContent = (isLastPillar && isLastQuestion) ? 'Complete Assessment' : 'Next Question';
}

function nextQuestion() {
  const pillarName = appState.allPillars[appState.currentPillarIndex];
  const pillar = assessmentData.pillars[pillarName];
  
  if (appState.currentQuestionIndex < pillar.questions.length - 1) {
    appState.currentQuestionIndex++;
  } else if (appState.currentPillarIndex < appState.allPillars.length - 1) {
    appState.currentPillarIndex++;
    appState.currentQuestionIndex = 0;
  } else {
    // Complete assessment
    calculateResults();
    showSection('results');
    displayResults();
    return;
  }
  
  showCurrentQuestion();
}

function previousQuestion() {
  if (appState.currentQuestionIndex > 0) {
    appState.currentQuestionIndex--;
  } else if (appState.currentPillarIndex > 0) {
    appState.currentPillarIndex--;
    const pillar = assessmentData.pillars[appState.allPillars[appState.currentPillarIndex]];
    appState.currentQuestionIndex = pillar.questions.length - 1;
  }
  
  showCurrentQuestion();
}

function calculateResults() {
  console.log('Calculating results with Excel-based scoring...');
  
  appState.results = {
    pillarScores: {},
    overallScore: 0,
    riskLevel: 'Not Assessed',
    totalAnswered: 0,
    totalQuestions: 0
  };
  
  let weightedSum = 0;
  let totalWeight = 0;
  
  appState.allPillars.forEach(pillarName => {
    const pillar = assessmentData.pillars[pillarName];
    let pillarMaxPoints = 0;
    let pillarEarnedPoints = 0;
    let pillarAnswered = 0;
    
    pillar.questions.forEach(question => {
      appState.results.totalQuestions++;
      
      // Find max possible points for this question
      const maxOption = question.options.reduce((max, option) => {
        const points = option.points * option.coefficient;
        return points > max ? points : max;
      }, 0);
      pillarMaxPoints += maxOption;
      
      // Calculate earned points
      if (appState.answers[question.id] !== undefined) {
        const selectedOption = question.options[appState.answers[question.id]];
        const earnedPoints = selectedOption.points * selectedOption.coefficient;
        pillarEarnedPoints += earnedPoints;
        pillarAnswered++;
        appState.results.totalAnswered++;
      }
    });
    
    // Calculate pillar percentage score
    const pillarScore = pillarMaxPoints > 0 ? Math.round((pillarEarnedPoints / pillarMaxPoints) * 100) : 0;
    
    appState.results.pillarScores[pillarName] = {
      score: pillarScore,
      earnedPoints: pillarEarnedPoints,
      maxPoints: pillarMaxPoints,
      answeredCount: pillarAnswered,
      totalQuestions: pillar.questions.length,
      weight: pillar.weight
    };
    
    // Add to weighted calculation only if questions were answered
    if (pillarAnswered > 0) {
      weightedSum += pillarScore * pillar.weight;
      totalWeight += pillar.weight;
    }
  });
  
  // Calculate overall weighted score
  appState.results.overallScore = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
  
  // Determine risk level based on overall score
  const score = appState.results.overallScore;
  if (score <= 20) appState.results.riskLevel = 'critical';
  else if (score <= 40) appState.results.riskLevel = 'high';
  else if (score <= 60) appState.results.riskLevel = 'medium';
  else if (score <= 80) appState.results.riskLevel = 'low';
  else appState.results.riskLevel = 'very-low';
  
  console.log('Results calculated:', appState.results);
}

function displayResults() {
  // Update overall score
  const scoreEl = document.getElementById('overallScore');
  if (scoreEl) scoreEl.textContent = appState.results.overallScore;
  
  // Update risk level
  const riskEl = document.getElementById('riskLevel');
  if (riskEl) {
    const riskLabels = {
      'critical': 'Critical Risk',
      'high': 'High Risk',
      'medium': 'Medium Risk', 
      'low': 'Low Risk',
      'very-low': 'Very Low Risk'
    };
    riskEl.textContent = riskLabels[appState.results.riskLevel];
    riskEl.className = `risk-level ${appState.results.riskLevel}`;
  }
  
  // Update company info
  const companyEl = document.getElementById('resultCompanyInfo');
  if (companyEl) {
    const sizeLabels = {
      'small': 'Small (<100 employees)',
      'medium': 'Medium (100-1000 employees)',
      'large': 'Large (1000-5000 employees)',
      'enterprise': 'Enterprise (5000+ employees)'
    };
    
    companyEl.innerHTML = `
      <h3>Assessment Results</h3>
      <p>${appState.companyInfo.industry} • ${sizeLabels[appState.companyInfo.size]} • ${appState.companyInfo.cloudPlatform}</p>
    `;
  }
  
  // Create spider chart
  createSpiderChart();
  
  // Create pillar breakdown
  createPillarBreakdown();
  
  // Create gap analysis
  createGapAnalysis();
}

function createSpiderChart() {
  const canvas = document.getElementById('spiderChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  // Clear any existing chart
  if (canvas.chart) {
    canvas.chart.destroy();
  }
  
  const labels = appState.allPillars.map(pillar => {
    const weight = Math.round(assessmentData.pillars[pillar].weight * 100);
    return `${assessmentData.pillars[pillar].icon} ${pillar} (${weight}%)`;
  });
  
  const data = appState.allPillars.map(pillar => appState.results.pillarScores[pillar].score);
  
  canvas.chart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Current Maturity Score',
        data: data,
        backgroundColor: '#1FB8CD33',
        borderColor: '#1FB8CD',
        borderWidth: 3,
        pointBackgroundColor: '#1FB8CD',
        pointBorderColor: '#fff',
        pointRadius: 6,
        pointBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          stepSize: 20,
          ticks: {
            font: {
              size: 12
            }
          },
          pointLabels: {
            font: {
              size: 11
            }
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
              const pillarName = appState.allPillars[context.dataIndex];
              const pillarResult = appState.results.pillarScores[pillarName];
              return [
                `${pillarName}: ${context.raw}%`,
                `Answered: ${pillarResult.answeredCount}/${pillarResult.totalQuestions}`,
                `Weight: ${Math.round(pillarResult.weight * 100)}%`
              ];
            }
          }
        }
      }
    }
  });
}

function createPillarBreakdown() {
  const container = document.getElementById('pillarDetails');
  if (!container) return;
  
  container.innerHTML = '';
  
  appState.allPillars.forEach(pillarName => {
    const pillar = assessmentData.pillars[pillarName];
    const result = appState.results.pillarScores[pillarName];
    
    const card = document.createElement('div');
    card.className = 'pillar-detail-card';
    
    let riskClass = 'medium';
    if (result.score <= 20) riskClass = 'critical';
    else if (result.score <= 40) riskClass = 'high';
    else if (result.score <= 60) riskClass = 'medium';
    else if (result.score <= 80) riskClass = 'low';
    else riskClass = 'very-low';
    
    card.innerHTML = `
      <div class="pillar-detail-header">
        <div class="pillar-detail-title">
          <span>${pillar.icon}</span>
          <span>${pillarName}</span>
          <span class="weight-indicator">(${Math.round(pillar.weight * 100)}% weight)</span>
        </div>
        <div class="pillar-detail-score text-${riskClass}">${result.score}%</div>
      </div>
      <div class="pillar-detail-info">
        Questions answered: ${result.answeredCount}/${result.totalQuestions} | 
        Points earned: ${result.earnedPoints}/${result.maxPoints} | 
        ${pillar.description}
      </div>
    `;
    
    container.appendChild(card);
  });
}

function createGapAnalysis() {
  const container = document.getElementById('gapAnalysis');
  if (!container) return;
  
  const gaps = [];
  
  appState.allPillars.forEach(pillarName => {
    const result = appState.results.pillarScores[pillarName];
    if (result.score < 60) { // Medium risk threshold
      gaps.push({
        pillar: pillarName,
        score: result.score,
        weight: result.weight,
        impact: result.weight * (60 - result.score), // Impact calculation
        recommendations: getRecommendations(pillarName, result.score)
      });
    }
  });
  
  // Sort by impact (weight * gap)
  gaps.sort((a, b) => b.impact - a.impact);
  
  if (gaps.length === 0) {
    container.innerHTML = `
      <div class="gap-item" style="border-left-color: #28a745; background-color: var(--color-bg-3);">
        <h4>🎉 Excellent Security Posture!</h4>
        <p>All assessed pillars show good or higher maturity levels (≥60%). Your organization demonstrates strong Zero Trust implementation.</p>
        <div class="gap-recommendations">
          <strong>Continue to:</strong>
          <ul>
            <li>Monitor and maintain current security controls</li>
            <li>Stay updated with evolving threat landscapes</li>
            <li>Regularly review and optimize existing processes</li>
            <li>Consider advanced automation and integration opportunities</li>
          </ul>
        </div>
      </div>
    `;
    return;
  }
  
  let html = '';
  gaps.forEach((gap, index) => {
    const priority = index < 3 ? 'high-priority' : '';
    const pillarIcon = assessmentData.pillars[gap.pillar].icon;
    
    html += `
      <div class="gap-item ${priority}">
        <h4>${pillarIcon} ${gap.pillar} - ${index < 3 ? 'High Priority' : 'Priority Area'}</h4>
        <p>Current Score: ${gap.score}% | Weight: ${Math.round(gap.weight * 100)}% | Impact Score: ${gap.impact.toFixed(1)}</p>
        <div class="gap-recommendations">
          <strong>Priority Recommendations:</strong>
          <ul>
            ${gap.recommendations.map(rec => `<li>${rec}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

function getRecommendations(pillarName, score) {
  const recommendations = {
    'Identity': [
      'Implement comprehensive conditional access policies with risk-based authentication',
      'Deploy passwordless authentication methods (FIDO2, Windows Hello)',
      'Establish identity governance with regular access reviews',
      'Integrate identity logs with SIEM for security monitoring'
    ],
    'Data': [
      'Implement automated data classification and labeling systems',
      'Deploy comprehensive DLP across endpoints and cloud platforms',
      'Establish unified data governance with encryption policies',
      'Integrate CASB for cloud application data protection'
    ],
    'Device': [
      'Deploy comprehensive EDR/MTD solutions across all endpoints',
      'Implement device compliance policies in conditional access',
      'Establish cloud-based device management (MDM/UEM)',
      'Enable TPM-based hardware security features'
    ],
    'Network': [
      'Implement network micro-segmentation and Zero Trust Network Access',
      'Deploy identity-based access controls over network perimeter security',
      'Establish comprehensive network encryption and monitoring',
      'Migrate applications to cloud for improved security posture'
    ],
    'Visibility': [
      'Deploy comprehensive SIEM with 90%+ system log coverage',
      'Implement SOAR for automated incident response',
      'Establish proactive threat hunting capabilities',
      'Integrate threat intelligence feeds with security monitoring'
    ],
    'Application': [
      'Implement SSO and conditional access for all cloud applications',
      'Deploy CASB for comprehensive SaaS/PaaS protection',
      'Establish DevSecOps with automated security testing',
      'Implement CSPM/CWPP for workload protection'
    ],
    'SecurityOps': [
      'Establish 24x7 SOC operations with documented processes',
      'Implement automated threat detection with optimized rules',
      'Deploy security orchestration across all security tools',
      'Establish regular threat hunting and security metrics reporting'
    ],
    'Automation': [
      'Automate security policy enforcement across all systems',
      'Implement automated incident response and remediation',
      'Deploy automated compliance monitoring and reporting',
      'Establish risk-based automated access decisions'
    ],
    'TPRM': [
      'Implement formal third-party risk assessment processes',
      'Establish continuous vendor security monitoring',
      'Deploy contractual security requirements and audit rights',
      'Assess fourth-party and supply chain risks'
    ],
    'Framework': [
      'Align with established cybersecurity frameworks (NIST CSF)',
      'Implement Continuous Threat Exposure Management (CTEM)',
      'Establish regulatory compliance programs',
      'Deploy security mesh architecture principles'
    ]
  };
  
  const baseRecs = recommendations[pillarName] || ['Improve security controls and processes'];
  
  // Prioritize based on score
  if (score <= 20) {
    return ['🚨 CRITICAL: ' + baseRecs[0], ...baseRecs.slice(1, 3)];
  } else if (score <= 40) {
    return ['⚠️ HIGH: ' + baseRecs[0], ...baseRecs.slice(1, 3)];
  } else {
    return baseRecs.slice(0, 3);
  }
}

function exportResults() {
  const results = {
    assessment: {
      timestamp: new Date().toISOString(),
      version: '2025.1',
      platform: 'Zero Trust Maturity Assessment'
    },
    organization: appState.companyInfo,
    results: {
      overallScore: appState.results.overallScore,
      riskLevel: appState.results.riskLevel,
      totalAnswered: appState.results.totalAnswered,
      totalQuestions: appState.results.totalQuestions,
      pillarScores: appState.results.pillarScores
    },
    answers: appState.answers,
    skippedQuestions: Array.from(appState.skippedQuestions)
  };
  
  const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `zero-trust-assessment-${Date.now()}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
}

function exportPDF() {
  // Generate comprehensive PDF report content
  const reportContent = generatePDFContent();
  
  // Create a simple PDF-like formatted text file
  const blob = new Blob([reportContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `zero-trust-assessment-report-${Date.now()}.txt`;
  link.click();
  
  URL.revokeObjectURL(url);
}

function generatePDFContent() {
  const timestamp = new Date().toLocaleDateString();
  let content = `
ZERO TRUST MATURITY ASSESSMENT REPORT
=====================================
Generated: ${timestamp}
Platform: Enterprise Zero Trust Assessment v2025.1

EXECUTIVE SUMMARY
=================
Overall Security Maturity Score: ${appState.results.overallScore}%
Risk Level: ${appState.results.riskLevel.replace('-', ' ').toUpperCase()}
Questions Answered: ${appState.results.totalAnswered}/${appState.results.totalQuestions}

ORGANIZATION PROFILE
===================
Industry: ${appState.companyInfo.industry}
Company Size: ${appState.companyInfo.size}
Primary Cloud Platform: ${appState.companyInfo.cloudPlatform}

DETAILED PILLAR ANALYSIS
========================
`;

  appState.allPillars.forEach(pillarName => {
    const pillar = assessmentData.pillars[pillarName];
    const result = appState.results.pillarScores[pillarName];
    
    content += `
${pillar.icon} ${pillarName.toUpperCase()} (Weight: ${Math.round(pillar.weight * 100)}%)
${'='.repeat(50)}
Maturity Score: ${result.score}%
Questions Answered: ${result.answeredCount}/${result.totalQuestions}
Points Earned: ${result.earnedPoints}/${result.maxPoints}
Description: ${pillar.description}

`;
  });

  content += `
PRIORITY RECOMMENDATIONS
========================
Based on the assessment results, focus on the following areas for maximum security improvement:

`;

  // Add top 5 recommendations from gap analysis
  const gaps = [];
  appState.allPillars.forEach(pillarName => {
    const result = appState.results.pillarScores[pillarName];
    if (result.score < 80) {
      gaps.push({
        pillar: pillarName,
        score: result.score,
        weight: result.weight,
        impact: result.weight * (80 - result.score)
      });
    }
  });

  gaps.sort((a, b) => b.impact - a.impact);
  gaps.slice(0, 5).forEach((gap, index) => {
    content += `${index + 1}. ${gap.pillar} (Score: ${gap.score}%, Weight: ${Math.round(gap.weight * 100)}%)
   Priority: ${gap.score <= 40 ? 'CRITICAL' : gap.score <= 60 ? 'HIGH' : 'MEDIUM'}
   
`;
  });

  content += `
METHODOLOGY
===========
This assessment uses coefficient-based scoring aligned with industry frameworks:
- Questions weighted by security impact coefficients
- Pillar scores calculated using earned vs. maximum possible points
- Overall score uses weighted average based on pillar importance
- Risk levels: Critical (0-20), High (21-40), Medium (41-60), Low (61-80), Very Low (81-100)

NEXT STEPS
==========
1. Review and prioritize recommendations based on organizational risk tolerance
2. Develop implementation roadmap with timeline and resource allocation
3. Establish regular assessment cycles (quarterly recommended)
4. Track progress against baseline scores
5. Integrate findings into security strategy and budget planning

Report generated by Zero Trust Maturity Assessment Platform
© 2025 Enterprise Security Assessment Tools
`;

  return content;
}

function resetAssessment() {
  if (confirm('Start a new assessment? Current progress will be lost.')) {
    // Clear all state
    appState = {
      currentSection: 'intro',
      companyInfo: {},
      currentPillarIndex: 0,
      currentQuestionIndex: 0,
      answers: {},
      skippedQuestions: new Set(),
      results: {},
      allPillars: Object.keys(assessmentData.pillars)
    };
    
    // Clear forms
    const form = document.getElementById('companyForm');
    if (form) form.reset();
    
    // Clear saved progress
    clearSavedProgress();
    
    // Return to intro
    showSection('intro');
  }
}

// Progress persistence functions
function saveProgress() {
  try {
    const progress = {
      companyInfo: appState.companyInfo,
      answers: appState.answers,
      skippedQuestions: Array.from(appState.skippedQuestions),
      currentPillarIndex: appState.currentPillarIndex,
      currentQuestionIndex: appState.currentQuestionIndex,
      timestamp: Date.now()
    };
    localStorage.setItem('ztAssessmentProgress', JSON.stringify(progress));
  } catch (e) {
    console.log('Could not save progress:', e);
  }
}

function loadSavedProgress() {
  try {
    const saved = localStorage.getItem('ztAssessmentProgress');
    if (saved) {
      const progress = JSON.parse(saved);
      // Only load if saved within last 24 hours
      if (Date.now() - progress.timestamp < 24 * 60 * 60 * 1000) {
        appState.companyInfo = progress.companyInfo || {};
        appState.answers = progress.answers || {};
        appState.skippedQuestions = new Set(progress.skippedQuestions || []);
        appState.currentPillarIndex = progress.currentPillarIndex || 0;
        appState.currentQuestionIndex = progress.currentQuestionIndex || 0;
        
        // If we have company info, show option to continue
        if (Object.keys(appState.companyInfo).length > 0) {
          const shouldContinue = confirm('Would you like to continue your previous assessment?');
          if (shouldContinue) {
            // Fill company form and go to assessment
            if (appState.companyInfo.size) document.getElementById('companySize').value = appState.companyInfo.size;
            if (appState.companyInfo.industry) document.getElementById('industry').value = appState.companyInfo.industry;
            if (appState.companyInfo.cloudPlatform) document.getElementById('cloudPlatform').value = appState.companyInfo.cloudPlatform;
            
            startAssessment();
          } else {
            clearSavedProgress();
          }
        }
      }
    }
  } catch (e) {
    console.log('Could not load saved progress:', e);
  }
}

function clearSavedProgress() {
  try {
    localStorage.removeItem('ztAssessmentProgress');
  } catch (e) {
    console.log('Could not clear saved progress:', e);
  }
}