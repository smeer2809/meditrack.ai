# MediTrack AI 💊
### AI-Powered Medication & Health Tracking Assistant
**United Nations SDG 3 – Good Health and Well-Being**

---

## Problem Statement

Millions of people — especially those managing chronic conditions like diabetes, hypertension, and heart disease — struggle to consistently take their medications on time. According to the WHO, poor medication adherence causes **125,000 deaths per year** and results in **10% of hospitalizations** globally. Patients also lack tools to understand their own health data or get instant answers to health questions without visiting a doctor.

This problem is especially severe in developing countries where:
- Access to healthcare is limited
- Health literacy is low
- Patients manage multiple medications with no tracking system

---

## Project Objective

MediTrack AI aims to **improve medication adherence and personal health management** using Artificial Intelligence. The application provides:
- Smart medication scheduling and reminders
- Vitals tracking with AI-powered insights
- A conversational AI health assistant
- Medication interaction checking
- Automated health reports for doctors

---

## Solution Description

MediTrack AI is a web-based health assistant that acts as a personal health companion. It enables patients to:
1. **Track all their medications** in one place with dosage, frequency, and refill dates
2. **Get timely reminders** so they never miss a dose
3. **Log daily vitals** (BP, blood sugar, heart rate, weight) and receive AI analysis
4. **Chat with an AI assistant** to get instant health advice based on their profile
5. **Check for drug interactions** before taking new medications
6. **Generate health reports** to share with their doctor

---

## Features

| Feature | Description |
|---|---|
| Dashboard | Real-time adherence score, today's schedule, weekly progress chart, AI tips |
| Medication Management | Add, track, and manage all prescriptions and supplements |
| Smart Reminders | Set time-based reminders with notification preferences |
| Vitals Tracking | Log BP, blood sugar, heart rate, weight with trend analysis |
| AI Health Assistant | Conversational chatbot for personalized health Q&A |
| Interaction Checker | Check for drug interactions between current medications |
| Health Reports | AI-generated summary reports for doctor visits |
| Patient Profile | Store medical conditions, allergies, emergency contacts |

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES6) |
| AI / NLP | Rule-based AI engine (expandable to OpenAI / Gemini API) |
| Fonts | Google Fonts (DM Sans, Playfair Display) |
| Hosting | GitHub Pages / Netlify / Vercel |

---

## Project Structure

```
meditrack-ai/
│
├── index.html          # Main application (single-page app)
├── css/
│   └── style.css       # All styles and layout
├── js/
│   └── app.js          # Application logic and AI responses
└── README.md           # Project documentation
```

---

## How to Run

1. **Clone this repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/meditrack-ai.git
   ```

2. **Open the app**
   ```bash
   cd meditrack-ai
   open index.html
   ```
   Or simply double-click `index.html` — no server required.

3. **Deploy to GitHub Pages**
   - Go to repository Settings → Pages
   - Set source to `main` branch → `/root`
   - Your app will be live at `https://YOUR_USERNAME.github.io/meditrack-ai`

---

## Screenshots

> See the `/screenshots` folder for all application screenshots covering:
> - Dashboard with adherence stats
> - Medications management page
> - Reminders setup
> - Vitals tracking and AI insights
> - AI health assistant chat
> - Patient profile

---

## SDG Alignment

This project directly addresses **UN Sustainable Development Goal 3: Good Health and Well-Being**, specifically:
- **Target 3.4** – Reduce premature mortality from non-communicable diseases (diabetes, hypertension)
- **Target 3.8** – Achieve universal health coverage and access to medicines
- **Target 3.b** – Support research and development of medicines for developing countries

---

## Future Scope

- Integration with real AI APIs (OpenAI GPT / Google Gemini) for smarter responses
- Mobile application (React Native / Flutter) with push notifications
- Wearable device integration (smartwatch, glucose monitor, BP monitor)
- Doctor portal for real-time patient monitoring
- Multilingual support for regional languages (Hindi, Tamil, Telugu)
- OCR-based prescription scanning — snap a photo of a prescription to auto-add medications
- Predictive analytics for health risk assessment
- Telemedicine integration for in-app doctor consultations
- Offline mode for low-connectivity areas

---

## Author

**[Your Name]**
Web Development Capstone Project
AI Solution for United Nations SDG 3

---

## License

This project is open source under the [MIT License](LICENSE).
