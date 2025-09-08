# 🔐 Zero Trust Maturity Assessment Toolkit  

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Status](https://img.shields.io/badge/status-active-success.svg)
![Zero Trust](https://img.shields.io/badge/Framework-Zero%20Trust-green)

---

## 📖 Overview  
The **Zero Trust Maturity Assessment Toolkit** is a **vendor-neutral, web-based solution** for evaluating Zero Trust maturity across multiple security domains.  

It aligns with **NIST SP 800-207**, the **CISA Zero Trust Maturity Model**, and other industry best practices—offering **actionable insights, visual analytics, and a board-ready assessment report**.  
All assessment data stays **local to your browser**, ensuring **privacy and data residency**.

---

## ✨ Features  

- **Comprehensive Coverage**  
  Assess across **10 pillars**:  
  *Identity, Device, Application, Data, Network, Visibility, Security Operations, Automation, Third-Party Risk, and Framework Alignment*  

- **Industry Alignment**  
  Built around **NIST, CISA**, and modern security models.  
  *Framework alignment (5 questions) is mandatory for every assessment.*  

- **Flexible Scoping**  
  Answer up to **82 detailed questions**, or focus only on selected pillars.  
  Robust **scoring logic** ensures accurate results.  

- **Interactive Results**  
  📊 Radar and bar charts visualize maturity and allow **industry benchmark comparison**.  

- **Gap Analysis**  
  ⚠️ Instant heatmaps highlight weaknesses and provide **prioritized remediation**.  

- **Data Residency**  
  🛡️ 100% client-side — **no cloud storage, no data transmission**.  

- **Exportable Reports**  
  📑 Easily include outputs in **executive or board presentations**.  

---

## 🚀 Usage  

1. Open **`index-updated.html`** (preferred) or **`index.html`** in any modern browser.  
   > ⚡ No server required.  

2. (Optional) Edit **`style.css`** to customize theme or accessibility.  

3. Enter company information & choose relevant Zero Trust pillars.  

4. Answer guided questions with examples and tips provided in the UI.  

5. Review:  
   - Weighted maturity score  
   - Radar & bar charts  
   - Pillar-by-pillar **gap analysis**  

6. Export or screenshot results to share with stakeholders.  

---

## 📊 Scoring & Logic  

- **Maturity Scale**  
  Each question scored on a **5-point scale**:  
  `Not Implemented → Basic → Medium → High → Advanced`  

- **Pillar Weights**  
  Reflects real-world risk distribution:  
  - Identity: **20%**  
  - Data: **18%**  
  - Device: **15%**  
  - Network: **15%**  
  - Visibility: **10%**  
  - Security Ops: **7%**  
  - Automation: **5%**  
  - Third-Party Risk: **5%**  
  - Framework Alignment: **5%**  

- **Risk Levels**  
  - 🔴 Critical: `0–20`  
  - 🟠 High: `21–40`  
  - 🟡 Medium: `41–60`  
  - 🟢 Low: `61–80`  
  - ✅ Very Low: `81–100`  

- **Benchmarking**  
  Compare results against datasets from **technology, financial, government, and other sectors**.  

---

## 🗂️ Project Structure  

```text
index-updated.html    # Main web UI (logic, scoring, charts)
index.html            # Legacy/stable version
app.js                # Core assessment logic & chart hooks
style.css             # Accessible theme & responsive design
README.md             # Documentation
Zero-Trust-Maturity-Questionnaire-v1.1.xlsx  # Example questionnaire source
