# AItern - Mock Interview Platform

AItern is a full-stack AI-powered mock interview platform built using **Next.js**, **Firebase**, **Vapi**, and **Google Gemini API**. It helps users practice interviews with voice-enabled AI interviewers and get real-time feedback.

Live Demo: [https://mock-interview-platform-three.vercel.app/](https://mock-interview-platform-three.vercel.app/)

---

## The problem it solves

People prepare for interviews by reading answers. The interview itself is spoken, with follow-up questions and time pressure, and that part is almost never practised.

**What users run into**

- Friends are not available or do not know the topic
- Practice with a coach is expensive
- After a rejection there is rarely any feedback
- Lists of questions do not fit the role or level

## 👨‍💻 Tech Stack

- **Frontend:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS, shadcn/ui components
- **Authentication:** Firebase Auth
- **AI Interviewer:** Google Gemini + Vapi (Voice API)
- **Database:** Firebase Firestore
---
## ⚙️ Project Setup

**Clone the Repository**
```bash
git clone https://github.com/72897/mock_interview_platform.git
cd mock_interview_platform
npm install
```

**Create `.env.local`**

Run `cp .env.example .env.local` and fill in the values. Never commit this file.
```env
# Firebase Admin
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Google Gemini API
GOOGLE_GENERATIVE_AI_API_KEY=your_google_gemini_api_key

# Vapi Config
NEXT_PUBLIC_VAPI_WEB_TOKEN=your_vapi_web_token
NEXT_PUBLIC_VAPI_WORKFLOW_ID=your_vapi_workflow_id
```

---

## 📁 Project Structure

```
├── app
│   ├── (auth)         # Authentication routes
│   ├── (root)         # Main routes
│   ├── api            # API routes
│   ├── favicon.ico
│   ├── globals.css    # Global styles
│   └── layout.tsx     # Root layout
│
├── components         # Reusable UI components
├── constants          # Static constants
├── firebase           # Firebase config
├── lib                # Utility functions
├── public             # Static assets
├── types              # TypeScript types
│
├── .env.local         # Environment variables
├── .gitignore
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 🔧 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project and register a web app
3. Enable **Authentication** (Email/Password)
4. Enable **Firestore Database**
5. Generate a service account key and copy credentials to `.env.local`

---

## 🔊 Vapi Setup (Voice API)

1. Visit [vapi.ai](https://vapi.ai/) and create an account
2. Create a new **Workflow**
3. Get your **Web Token** and **Workflow ID** from the dashboard
4. Add them to your `.env.local`
5. Vapi is used for real-time voice interaction between user and AI interviewer

---

## 🤖 Google Gemini API Setup

1. Go to [Google AI Studio](https://aistudio.google.com)
2. Create a Gemini API Key
3. Add it to `.env.local` under `GOOGLE_GENERATIVE_AI_API_KEY`
4. Used to generate real-time interview questions and responses

---

## How to run it

1. Install [Node.js](https://nodejs.org) 22 or newer.

2. On this page, click the green **Code** button, then **Download ZIP**. Extract the ZIP file.

3. Open the extracted folder. On Windows, click the address bar, type `cmd` and press Enter. A black window opens in this folder.

4. Install the libraries. This is needed only once.

   ```bash
   npm install
   ```

5. Create the settings file.

   Windows:

   ```bat
   copy .env.example .env.local
   ```

   Linux and Mac:

   ```bash
   cp .env.example .env.local
   ```

6. Create free accounts for [Firebase](https://console.firebase.google.com), [Google Gemini](https://aistudio.google.com/apikey) and [Vapi](https://vapi.ai). Open `.env.local` with a text editor and fill in every line. Without these keys nobody can sign in.

7. Start the app.

   ```bash
   npm run dev
   ```

8. Open http://localhost:3000 in your browser.

To stop the app, press Ctrl + C in the black window.

---

## 📫 Contact

Made with ❤️ by [Kunal Singh](https://www.linkedin.com/in/kunal-singh-454368289/)

GitHub: [72897](https://github.com/72897/)

