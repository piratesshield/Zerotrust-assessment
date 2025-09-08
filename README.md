Zero Trust Maturity Assessment Toolkit
Overview
This solution is a vendor-neutral, web-based toolkit for evaluating Zero Trust maturity across multiple security domains. It aligns with NIST SP 800-207, the CISA Zero Trust Maturity Model, and leading industry best practices, offering actionable insights, visual analytics, and a board-ready assessment report, while keeping all assessment data local to guarantee privacy.

Features
Comprehensive Coverage: Evaluate across 10 pillars: Identity, Device, Application, Data, Network, Visibility, Security Operations, Automation, Third-Party Risk, and Framework Alignment.

Industry Alignment: Follows NIST, CISA, and modern security models. Framework alignment (5 questions) is mandatory for all assessments.

Flexible Scoping: Complete up to 82 detailed questions. Pillars can be individually selected, with robust scoring logic.

Interactive Results: Radar and bar charts visualize your maturity and compare against industry benchmarks.

Gap Analysis: Instant heat-mapping of weaknesses and prioritized remediation recommendations.

Data Residency: All answers and results are processed in your browser—no cloud storage, no transmission.

Export: Ready for exporting or inclusion in board presentations.

Usage
Open index-updated.html or (legacy) index.html in any modern web browser—no server required.

Optional: Adjust the included style.css for theming or accessibility preferences.

Complete the company information and select relevant Zero Trust pillars to assess.

Answer the questions, referencing examples, and implementation tips in the app UI.

Review your weighted maturity score, radar/bar charts, and pillar-by-pillar gap analysis.

Export or screenshot results as needed for sharing.

Scoring & Logic
Maturity Scale: Each question is scored on a 5-point scale (: Not Implemented, : Basic,

index.html
Generated File
Medium, : High, : Advanced).

Pillar Weights: Assessment reflects the proportional risk focus of each pillar (e.g., Identity 20%, Data 18%, Device 15%, etc.).

Risk Levels: Outcome is classified as Critical (0-20), High (21-40), Medium (41-60), Low (61-80), Very Low (81-100).

Benchmarking: Compare your posture to industry averages drawn from current technology, financial, government, and sector datasets.

Project Structure
text
index-updated.html    # Main web UI (all scoring, logic, and charts)
index.html            # Legacy/stable UI version
app.js                # All core assessment logic, data, scoring, and chart hooks
style.css             # Extensive, accessible theme and responsive design
README.md             # What you're reading now
Zero-Trust-Maturity-Questionnaire-v1.1.xlsx # Example questionnaire basis (source)
Requirements
Any Chromium/Firefox/Safari-based browser, 2022 or newer

No dependencies, no server, no build step
