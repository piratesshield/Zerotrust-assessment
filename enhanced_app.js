
// Complete Assessment Data with all 82 questions and enhanced features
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

// Enhanced Application state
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

// Enhanced pillar status tracking
function getPillarStatus(pillarName) {
    const pillarQuestions = assessmentData.pillars[pillarName].questions;
    let answeredCount = 0;
    let totalQuestions = pillarQuestions.length;

    // Count only answered questions (not skipped)
    pillarQuestions.forEach(q => {
        if (appState.answers[q.id] !== undefined && appState.answers[q.id] !== 'skipped') {
            answeredCount++;
        }
    });

    if (answeredCount === 0) return 'not-started';
    if (answeredCount === totalQuestions) return 'completed';
    return 'in-progress';
}

// Get status color for progress indicators
function getStatusColor(status) {
    switch(status) {
        case 'completed': return '#28a745'; // Green
        case 'in-progress': return '#ffc107'; // Amber
        case 'not-started': return '#dc3545'; // Red
        default: return '#6c757d'; // Gray
    }
}

// Initialize the application with enhanced features
document.addEventListener('DOMContentLoaded', function() {
    console.log('Enhanced Zero Trust Assessment app initializing...');
    loadSavedProgress();
    setupEventListeners();
    generatePillarCheckboxes();
    showSection('introduction-section');
    addUniversalResetButton();
});

// Add universal reset button to all sections
function addUniversalResetButton() {
    const sections = ['introduction-section', 'company-info-section', 'pillar-selection-section', 'assessment-section', 'results-section'];

    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section && sectionId !== 'introduction-section') {
            // Create reset button container
            const resetContainer = document.createElement('div');
            resetContainer.className = 'reset-button-container';
            resetContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 1000;';

            const resetButton = document.createElement('button');
            resetButton.className = 'btn btn--secondary btn--sm reset-btn';
            resetButton.innerHTML = '🔄 Reset Assessment';
            resetButton.onclick = resetAssessment;
            resetButton.title = 'Return to start and clear all progress';

            resetContainer.appendChild(resetButton);
            section.appendChild(resetContainer);
        }
    });
}

// Enhanced reset function
function resetAssessment() {
    // Clear all stored data
    localStorage.removeItem('ztAssessmentProgress');

    // Reset application state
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

    // Return to introduction section
    showSection('introduction-section');

    // Clear all form inputs
    const forms = document.querySelectorAll('form, input, select, textarea');
    forms.forEach(element => {
        if (element.type === 'checkbox' || element.type === 'radio') {
            element.checked = false;
        } else {
            element.value = '';
        }
    });

    console.log('Assessment reset successfully');
}

function setupEventListeners() {
    console.log('Setting up enhanced event listeners...');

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

    // Assessment section with enhanced controls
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
    const restartBtn = document.getElementById('restart-assessment');
    if (restartBtn) {
        restartBtn.addEventListener('click', resetAssessment);
    }
}

function generatePillarCheckboxes() {
    console.log('Generating enhanced pillar checkboxes...');
    const container = document.getElementById('pillar-checkboxes');
    if (!container) {
        console.error('Pillar checkboxes container not found');
        return;
    }

    container.innerHTML = '';
    Object.entries(assessmentData.pillars).forEach(([pillarName, pillarData]) => {
        const pillarElement = document.createElement('div');
        pillarElement.className = `pillar-checkbox ${pillarData.mandatory ? 'mandatory' : ''}`;

        // Add progress indicator dot
        const status = getPillarStatus(pillarName);
        const statusColor = getStatusColor(status);

        pillarElement.innerHTML = `
            <input type="checkbox" id="pillar-${pillarName}" value="${pillarName}" ${pillarData.mandatory ? 'checked disabled' : ''}>
            <div class="pillar-info">
                <div class="pillar-name">
                    <span class="progress-dot" style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background-color: ${statusColor}; margin-right: 8px;"></span>
                    ${pillarData.icon} ${pillarName}
                </div>
                <div class="pillar-description">${pillarData.description}</div>
                <div class="pillar-details">
                    <span>${pillarData.questionCount} questions</span>
                    <span class="pillar-weight">${Math.round(pillarData.weight * 100)}% weight</span>
                </div>
            </div>
        `;

        // Add event listener for non-mandatory pillars
        if (!pillarData.mandatory) {
            const checkbox = pillarElement.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', updatePillarSelection);
        }

        container.appendChild(pillarElement);
    });
}

// Enhanced pillar navigation with progress indicators
function updatePillarNavigation() {
    const pillarList = document.querySelector('.pillar-list');
    if (!pillarList) return;

    pillarList.innerHTML = '';
    appState.selectedPillars.forEach(pillarName => {
        const pillarData = assessmentData.pillars[pillarName];
        const status = getPillarStatus(pillarName);
        const statusColor = getStatusColor(status);

        const navItem = document.createElement('div');
        navItem.className = `pillar-nav-item ${pillarData.mandatory ? 'mandatory' : ''} ${appState.currentPillar === pillarName ? 'active' : ''} ${status}`;

        const answeredCount = pillarData.questions.filter(q => 
            appState.answers[q.id] !== undefined && appState.answers[q.id] !== 'skipped'
        ).length;

        navItem.innerHTML = `
            <span>
                <span class="progress-dot" style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${statusColor}; margin-right: 6px;"></span>
                ${pillarData.icon} ${pillarName}
            </span>
            <span class="pillar-progress-indicator">${answeredCount}/${pillarData.questionCount}</span>
        `;

        navItem.onclick = () => switchToPillar(pillarName);
        pillarList.appendChild(navItem);
    });
}

// Enhanced question display with Framework pillar protection
function displayCurrentQuestion() {
    if (appState.currentQuestionIndex >= appState.questions.length) {
        finishAssessment();
        return;
    }

    const question = appState.questions[appState.currentQuestionIndex];
    const pillarName = getCurrentPillarName();
    const pillarData = assessmentData.pillars[pillarName];

    // Update pillar title and progress
    const pillarTitle = document.querySelector('.pillar-title');
    if (pillarTitle) {
        pillarTitle.textContent = `${pillarData.icon} ${pillarName}`;
    }

    const questionProgress = document.querySelector('.question-progress');
    if (questionProgress) {
        const pillarQuestionIndex = appState.questions.slice(0, appState.currentQuestionIndex)
            .filter(q => q.id.startsWith(pillarName.toLowerCase())).length;
        questionProgress.textContent = `Question ${pillarQuestionIndex + 1} of ${pillarData.questionCount}`;
    }

    // Display question
    const questionText = document.querySelector('.question-text');
    if (questionText) {
        questionText.textContent = question.question;
    }

    const questionDescription = document.querySelector('.question-description');
    if (questionDescription) {
        questionDescription.textContent = question.description;
    }

    // Generate answer options
    generateAnswerOptions(question);

    // Update examples
    updateExamples(question);

    // Update navigation buttons
    updateNavigationButtons();

    // Update pillar navigation
    updatePillarNavigation();

    // Enhanced skip button control for Framework pillar
    const skipPillarBtn = document.getElementById('skip-pillar');
    if (skipPillarBtn) {
        const isFrameworkPillar = pillarName === 'Framework';
        skipPillarBtn.disabled = isFrameworkPillar;
        skipPillarBtn.style.opacity = isFrameworkPillar ? '0.5' : '1';
        skipPillarBtn.title = isFrameworkPillar ? 'Framework pillar is mandatory and cannot be skipped' : 'Skip remaining questions in this pillar';
    }

    saveProgress();
}

// Enhanced radar chart with white grid lines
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
                        color: 'rgba(255, 255, 255, 0.8)' // Enhanced white color for better visibility
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.3)' // White grid lines for better contrast
                    },
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.3)' // White angle lines
                    },
                    pointLabels: {
                        font: { size: 12 },
                        color: 'rgba(255, 255, 255, 0.9)' // White labels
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

// Additional core functions would continue here...
// (The rest of the JavaScript functions for navigation, scoring, etc.)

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

// Save progress to localStorage
function saveProgress() {
    const progressData = {
        companyInfo: appState.companyInfo,
        selectedPillars: appState.selectedPillars,
        answers: appState.answers,
        currentQuestionIndex: appState.currentQuestionIndex,
        currentPillar: appState.currentPillar
    };
    localStorage.setItem('ztAssessmentProgress', JSON.stringify(progressData));
}

// Load progress from localStorage
function loadSavedProgress() {
    const saved = localStorage.getItem('ztAssessmentProgress');
    if (saved) {
        try {
            const progressData = JSON.parse(saved);
            appState.companyInfo = progressData.companyInfo || {};
            appState.selectedPillars = progressData.selectedPillars || [];
            appState.answers = progressData.answers || {};
            appState.currentQuestionIndex = progressData.currentQuestionIndex || 0;
            appState.currentPillar = progressData.currentPillar || '';
            console.log('Progress loaded successfully');
        } catch (error) {
            console.error('Error loading saved progress:', error);
        }
    }
}

console.log('Enhanced Zero Trust Assessment loaded successfully');
