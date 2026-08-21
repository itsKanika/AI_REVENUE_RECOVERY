# 🛡️ Refund Sentinel

### AI-Powered Refund Intelligence for Razorpay Merchants

[![React](https://img.shields.io/badge/React-18.x-blue)](https://reactjs.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.x-38bdf8)](https://tailwindcss.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-API-0C53A7)](https://razorpay.com/)
[![Groq](https://img.shields.io/badge/Groq-API-000000)](https://groq.com/)

---

## 📌 About The Project

**Refund Sentinel** is an AI-powered refund intelligence dashboard built for Razorpay merchants. It helps detect duplicate refunds, identify refund abuse patterns, reconcile COD collection gaps, and flag high-risk customers — **before money is lost**.

**Primary Track:** Track 3: AI Revenue Recovery  
**Secondary Tracks:** Track 2: AI Risk Manager | Track 4: AI Finance Controller

---

## 🎯 The Problem It Solves

| Problem | Impact | How Refund Sentinel Helps |
|---------|--------|---------------------------|
| **Duplicate Refunds** | Merchants lose ₹5,000–₹15,000 per incident | AI detects duplicates before processing |
| **Refund Abuse** | Customers with 80% refund rates | Flags high-risk customers proactively |
| **COD Reconciliation** | 8-12% revenue leakage | Automates reconciliation, finds gaps |
| **No Audit Trail** | Merchants can't explain fraud decisions | AI explains every flagged refund |
| **Manual Reporting** | Ops teams spend hours on spreadsheets | One-click CSV reports |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Duplicate Refund Detector** | AI detects duplicate refunds in real-time with plain-English explanations |
| **COD Reconciliation** | Automatically matches COD collections against orders, identifies gaps |
| **Refund Abuse Predictor** | Scores customers by risk level (High/Medium/Low) |
| **Real Razorpay Integration** | Fetches live test refunds from Razorpay API |
| **Groq AI Integration** | Analyzes refund patterns and provides intelligent recommendations |
| **Add New Refund** | Simulate new refunds arriving — AI auto-flags duplicates |
| **Live Feed** | Real-time activity log of all refund events |
| **AI Explanations** | Click any flagged refund to see detailed risk factors |
| **One-Click Actions** | Approve or Flag refunds with immediate feedback |
| **CSV Reports** | Download findings and risk reports as CSV files |
| **Responsive Design** | Works on desktop and mobile |

---
## Demo Images
<img width="1237" height="802" alt="Screenshot 2026-08-21 at 5 00 11 PM" src="https://github.com/user-attachments/assets/b2c55060-8693-45fa-93f6-bb4bc8dc3080" />
<img width="1196" height="809" alt="Screenshot 2026-08-21 at 5 00 52 PM" src="https://github.com/user-attachments/assets/35b312b5-28da-48a3-8180-5e30d4e319ef" />
<img width="1058" height="757" alt="Screenshot 2026-08-21 at 5 01 26 PM" src="https://github.com/user-attachments/assets/51866411-a71a-429d-82e9-94b345e5cb8c" />

<img width="1071" height="763" alt="Screenshot 2026-08-21 at 5 01 38 PM" src="https://github.com/user-attachments/assets/50c38fe2-f9a3-4bac-a2c0-d789e3f05a16" />



_____
## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 18 + Tailwind CSS |
| API Client | Axios |
| AI Integration | Groq API (LLaMA 3 70B) |
| Payment Gateway | Razorpay Test API |


---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- Razorpay Test API Keys ([Get from Dashboard](https://dashboard.razorpay.com/))
- Groq API Key ([Get from Console](https://console.groq.com/))

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/yourusername/refund-sentinel.git
cd Revenue recovery
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root directory:

```env
REACT_APP_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY
REACT_APP_RAZORPAY_KEY_SECRET=YOUR_SECRET
REACT_APP_GROQ_API_KEY=gsk_YOUR_KEY
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the app**

```
http://localhost:3000
```

---

## 📊 How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                    REFUND SENTINEL                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. App Loads                                               │
│     └── Fetches Razorpay test refunds via API              │
│     └── Falls back to mock data if API fails              │
│                                                             │
│  2. AI Analysis (Groq)                                     │
│     └── Analyzes refund patterns                           │
│     └── Detects duplicates and abuse                       │
│     └── Updates dashboard stats                            │
│                                                             │
│  3. User Actions                                           │
│     └── Approve or Flag refunds (one click)               │
│     └── Add new refunds (AI auto-flags duplicates)        │
│     └── Download CSV reports                               │
│                                                             │
│  4. Real-time Feedback                                     │
│     └── Toast notifications for every action               │
│     └── Stats update instantly                             │
│     └── Live feed shows activity log                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
refund-sentinel/
├── src/
│   ├── App.js              # Main application
│   ├── index.css           # Tailwind styles
│   └── index.js            # Entry point
├── public/
│   └── index.html
├── .env                    # API keys (not committed)
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🎬 Demo Script

| Time | Action | What Happens |
|------|--------|--------------|
| 0:00 | Open app | Refund Sentinel loads with Razorpay test data |
| 0:30 | View Tab 1 | 10 refunds, 4 duplicates, ₹42,500 saved |
| 1:00 | Click flagged row | AI modal with risk explanation |
| 1:30 | Click "Analyze Now" | Groq AI analyzes → stats update |
| 2:00 | Click Approve/Flag | Status changes → toast notification |
| 2:30 | Add new refund | AI auto-flags duplicate → stats update |
| 3:00 | View Tab 2 | COD Reconciliation with 10 mismatches |
| 3:30 | Click "Reconcile Now" | Toast confirmation |
| 4:00 | View Tab 3 | 10 customers with risk levels |
| 4:30 | Click "Generate Report" | CSV download |

---

## 📈 Key Metrics

| Metric | Value |
|--------|-------|
| Total Refunds Analyzed | 10 |
| Duplicates Detected | 4 |
| Amount Saved | ₹42,500 |
| COD Gap Found | ₹32,700 |
| High-Risk Customers | 3 |
| AI Scans | 2,847 |
| Revenue Protected | ₹75,200+ |

---

## 🔗 API Integration

### Razorpay API

- **Endpoint:** `GET /v1/refunds`
- **Auth:** Basic Auth (Key ID + Key Secret)
- **Purpose:** Fetches test refunds from Razorpay environment

### Groq API

- **Endpoint:** `POST /openai/v1/chat/completions`
- **Model:** `llama3-70b-8192`
- **Purpose:** Analyzes refund patterns and detects anomalies

---

## 🙏 Acknowledgments

- **Razorpay** — For the API and hackathon opportunity
- **Groq** — For the fast, free AI inference
- **Open Source Community** — For React, Tailwind, and all tools

---

## 📄 License

MIT License — Free for personal and commercial use.

---

## 📬 Contact

**Team Name:** [Your Team Name]  
**Hackathon:** Razorpay Hackathon 2026  
**Track:** Track 3: AI Revenue Recovery

---

## ⭐ Show Your Support

If you found this project helpful, please give it a ⭐ on GitHub!

---

**Built in 48 hours. Zero cost. Ready to deploy.** 🚀
