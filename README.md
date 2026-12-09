# 🤖 InterviewIQ.ai - AI Interview Agent (MERN Stack)

**InterviewIQ.ai** is a comprehensive, AI-powered mock interview platform built using the MERN Stack. It acts as a realistic human interviewer that can evaluate candidates based on their resumes, roles, and experience. It listens to user answers via microphone, provides AI-driven feedback, scores candidates on confidence, communication, and correctness, and generates a downloadable PDF performance report.

---

## ✨ Features

* **Resume Analysis:** Upload a PDF resume, and the AI automatically extracts your roles, experience, projects, and skills to generate personalized interview questions.
* **Smart Voice Interview:** Experience a realistic interview simulation where the AI agent speaks questions out loud, and you can answer back using your microphone.
* **Adaptive Difficulty:** Questions are generated dynamically with varying difficulty levels (Easy, Medium, Hard).
* **Real-time Performance Evaluation:** AI evaluates your answers to provide feedback on:
    * Confidence
    * Communication
    * Correctness (Technical Accuracy)
* **Interview Modes:** Choose between **HR Interview** and **Technical Interview** modes.
* **Credit System & Payment Gateway:** Users start with free credits. Conducting an interview consumes credits. Seamlessly purchase more credits using the integrated **Razorpay** payment gateway.
* **Analytics & Reports:** View past interview history and download detailed performance reports in PDF format.
* **Authentication:** Secure Google OAuth login using Firebase.

---

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS
* Framer Motion (Animations)
* Redux Toolkit (State Management)
* React Router DOM
* Axios
* Recharts (Data Visualization)
* JSPDF & JSPDF-Autotable (PDF Generation)
* Web Speech API (Speech-to-Text & Text-to-Speech)

**Backend:**
* Node.js & Express.js
* MongoDB Atlas & Mongoose
* JSON Web Tokens (JWT) & Cookie Parser (Auth)
* Multer (File Upload handling)
* PDF.js (Resume Parsing)
* OpenRouter API (LLM Integration - GPT-4o-mini)
* Razorpay API (Payment Processing)

---

## 🚀 Installation and Setup

### Prerequisites
* Node.js installed
* MongoDB Atlas Account
* OpenRouter API Key
* Razorpay Account (Test Mode)
* Firebase Project (for Google Auth)
# InterviewIQ.AI — AI-Powered Mock Interview Platform

InterviewIQ.AI is a web application for students and job seekers to practise job interviews. A user signs in with Google, chooses a job role and interview type, and receives AI-generated questions. The application presents the questions one by one, provides a timed interview experience, evaluates submitted answers, and saves the results so the user can review their performance later.

This README explains the project from a beginner's perspective: what each part does, how information moves through the system, and how to run the application locally.

> **Implementation note:** This documentation is based on the source code in the supplied project archive. Some interface copy describes capabilities more broadly than the current backend implementation. The notes at the end identify important boundaries and items to verify before deploying publicly.

## Contents

- [1. Project overview](#1-project-overview)
- [2. Main features](#2-main-features)
- [3. Technology stack](#3-technology-stack)
- [4. System architecture](#4-system-architecture)
- [5. Complete user journey](#5-complete-user-journey)
- [6. Interview pipeline in detail](#6-interview-pipeline-in-detail)
- [7. Authentication and user session](#7-authentication-and-user-session)
- [8. Credits and payment flow](#8-credits-and-payment-flow)
- [9. Interview history and reports](#9-interview-history-and-reports)
- [10. Backend API reference](#10-backend-api-reference)
- [11. Database design](#11-database-design)
- [12. Project structure](#12-project-structure)
- [13. Run the project locally](#13-run-the-project-locally)
- [14. Environment variables and external services](#14-environment-variables-and-external-services)
- [15. Important implementation details and limitations](#15-important-implementation-details-and-limitations)
- [16. Quick glossary](#16-quick-glossary)

## 1. Project overview

### The problem

Preparing for an interview can be difficult when a student does not have someone available to conduct a practice interview or give feedback. InterviewIQ.AI provides a guided practice session that can be repeated and reviewed.

### The solution

The application combines a web interface with server-side AI calls. The candidate supplies interview context—such as role, experience, skills, projects, and optionally resume content. The backend sends that context to an AI model to generate questions. The candidate answers each question, and the backend asks the model to evaluate the answer and return scores and feedback.

### Main result

At the end of an interview, the user can see an overall score, average scores for confidence, communication, and correctness, and question-by-question feedback. Interview records are stored in MongoDB and can be opened again from Interview History.

## 2. Main features

| Feature | What it does |
|---|---|
| Google sign-in | Signs in through Firebase Google authentication and creates or finds the user's application account. |
| Resume analysis | Accepts a PDF resume, extracts its text, and asks the AI to identify role, experience, projects, and skills. |
| Interview setup | Lets the candidate set role, experience, and interview mode (HR or Technical). |
| AI question generation | Generates five questions using the candidate's context, with a defined difficulty progression. |
| Interview session | Presents questions one at a time, speaks them using browser speech synthesis, and provides a timer and speech-recognition input where supported. |
| Answer evaluation | Evaluates each submitted answer and returns scores and written feedback. |
| Performance report | Summarizes the interview and shows question-level results. |
| Interview history | Lists saved interviews, their status, date, mode, and score. |
| PDF export | Creates a downloadable PDF report in the browser. |
| Credit packages | Shows free, starter, and pro credit packages and uses Razorpay to process paid packages. |

## 3. Technology stack

### Frontend

- **React** — builds the pages and reusable interface components.
- **Vite** — runs the development server and builds the frontend.
- **React Router** — navigates between pages.
- **Redux Toolkit** — keeps the current user data in shared client state.
- **Axios** — sends HTTP requests to the backend.
- **Tailwind CSS** — styles the interface.
- **Firebase Authentication** — provides Google sign-in.
- **Browser Speech APIs** — `speechSynthesis` speaks questions and feedback; `webkitSpeechRecognition` is used for speech-to-text in supported browsers. Audio is processed in the browser; the backend receives text.
- **Recharts and react-circular-progressbar** — display report visualizations.
- **jsPDF and jspdf-autotable** — create the downloadable report.
- **Motion and React Icons** — provide interface animations and icons.

### Backend

- **Node.js with Express** — exposes the application API.
- **MongoDB with Mongoose** — stores users, interviews, and payment records.
- **JWT and cookie-parser** — issue and read the application session token.
- **Multer** — receives uploaded resume files.
- **pdfjs-dist** — extracts text from PDF resumes.
- **Axios** — calls the AI provider.
- **OpenRouter** — routes AI requests to `openai/gpt-4o-mini`.
- **Razorpay** — creates payment orders and supports payment verification.
- **dotenv** — loads server configuration from environment variables.

## 4. System architecture

The project has a frontend, backend, database, and external service providers.

```text
Candidate
   |
   v
React + Vite frontend
   |  HTTP requests (Axios), session cookie
   v
Express API server
   |------ MongoDB (users, interviews, payments)
   |------ OpenRouter / AI model (resume parsing, questions, evaluation)
   |------ Razorpay (payment orders and verification)
   |
   v
JSON responses back to the frontend
   |
   v
Interview UI, history, report, PDF download
```

### What each layer is responsible for

1. **Frontend:** gathers input, displays questions, manages the interview screens, starts browser speech features, and renders reports.
2. **Backend:** validates required inputs, checks the session, calls external services, calculates aggregate scores, and reads/writes database records.
3. **MongoDB:** preserves the user profile, interview questions and answers, scores, feedback, and payment state.
4. **AI provider:** generates structured resume information, interview questions, and evaluation feedback.
5. **Razorpay:** handles the payment checkout process. The backend verifies the returned payment signature before adding credits.

The frontend does not connect directly to MongoDB. It communicates with the Express API. The OpenRouter and Razorpay secrets belong on the server, not in the browser.

## 5. Complete user journey

### Step 1 — Open the home page

The home page introduces the interview practice service. Its marketing copy mentions smart follow-ups and adaptive difficulty, but the current backend implementation generates a fixed set of five questions before the session; it does not generate answer-dependent follow-up questions. The user can choose **Start Interview** or **View History**. If there is no user in the frontend's Redux state, the app opens the sign-in interface instead of proceeding.

### Step 2 — Sign in with Google

1. The user chooses **Continue with Google**.
2. Firebase opens the Google sign-in flow and returns the signed-in user's display name and email to the frontend.
3. The frontend sends the name and email to `POST /api/auth/google`.
4. The backend looks for a user with that email in MongoDB. If none exists, it creates one.
5. The backend signs a JWT containing the user's database ID and sets it in a cookie.
6. The user data is stored in Redux for the current frontend session.

The JWT is configured to expire after seven days. Protected API requests send the cookie using Axios's `withCredentials: true` option.

### Step 3 — Set up an interview

The interview page starts at **Step 1: Setup**. The candidate supplies the job role, experience level, and mode (HR or Technical). The setup also supports resume upload and uses the extracted resume context, projects, and skills when available.

### Step 4 — Generate questions

When the candidate starts, the frontend calls `POST /api/interview/generate-questions`. The backend checks the session and requires role, experience, and mode. It also checks that the user has at least 50 credits.

The AI is instructed to return exactly five questions, progressing from easy to hard. The backend saves the interview and its questions in MongoDB, deducts 50 credits, and returns the interview ID and questions to the frontend.

### Step 5 — Complete the interview

The interview UI presents each question in sequence. It uses browser speech synthesis to read the prompt and can use browser speech recognition to transcribe the candidate's answer. A countdown timer is associated with each question.

The candidate submits an answer. The frontend sends the answer, question index, interview ID, and time taken to the backend. The backend either records a zero score for a blank/late answer or asks the AI to evaluate the response. Feedback is returned to the interface. The candidate continues until the last question, then the frontend requests the final report.

### Step 6 — Review the report

The backend calculates the average score across the interview questions and the average confidence, communication, and correctness values. The report screen displays the overall result and question-wise feedback. The user can download a PDF or return to Interview History.

### Step 7 — Return to a previous interview

Interview History requests the signed-in user's interviews, newest first. Selecting a record opens its report page, which fetches the saved interview data by ID.

### Step 8 — Purchase more credits (optional)

The Pricing page presents a free option and two paid packages. A paid purchase creates a Razorpay order, opens Razorpay Checkout, and sends the payment response back to the backend for signature verification. Once verified, the purchased credits are added to the user's account.

## 6. Interview pipeline in detail

This is the main functional pipeline of the project.

### A. Resume upload and parsing

1. The frontend uploads a PDF using the `resume` form field to `POST /api/interview/resume`.
2. The request passes through the JWT authentication middleware and Multer.
3. Multer saves the uploaded file temporarily in the server's `public` directory. The configured maximum upload size is 5 MB.
4. `pdfjs-dist` reads the PDF and extracts text page by page.
5. The backend normalizes whitespace and sends the extracted text to the AI service.
6. The AI is instructed to return JSON containing `role`, `experience`, `projects`, and `skills`.
7. The backend parses that JSON, deletes the temporary file, and returns the extracted fields and full resume text to the frontend.

The extracted text can then be included in the question-generation request. Resume parsing is an assistive extraction step; the candidate should review the resulting role and experience rather than assuming every extraction is correct.

### B. Question generation

The question-generation request includes:

- Role
- Experience
- Interview mode
- Resume text (if available)
- Projects (if available)
- Skills (if available)

The backend builds a prompt and asks the AI for five natural, single-sentence questions. The prompt sets the progression as:

| Question | Requested difficulty | Time limit stored for question |
|---|---|---:|
| 1 | Easy | 60 seconds |
| 2 | Easy | 60 seconds |
| 3 | Medium | 90 seconds |
| 4 | Medium | 90 seconds |
| 5 | Hard | 120 seconds |

The generated questions are stored with the interview record. The backend deducts 50 credits for generating the interview.

### C. Voice and timed interview

The browser's speech synthesis reads the introduction, questions, and feedback aloud. The app selects a browser-provided voice when available and adjusts its rate and pitch. It can use the Web Speech recognition implementation exposed as `webkitSpeechRecognition` to append recognized speech to the answer text.

The timer uses the time limit stored on the current question. The candidate can submit the recognized or typed answer. Browser speech features depend on browser support and permissions; the backend receives answer text, not an audio recording.

### D. Answer evaluation

For each answer, the backend sends the question and candidate's answer to the AI. The evaluation prompt requests scores from 0 to 10 for:

- **Confidence** — how clearly and confidently the response is presented.
- **Communication** — how easy the answer is to understand.
- **Correctness** — how accurate, relevant, and complete the answer is.

The AI is instructed to return JSON with these scores, a `finalScore`, and short feedback. The backend saves the answer, scores, and feedback in the interview's question record.

If no answer is submitted, the score is set to zero with a no-answer message. If the submitted time exceeds the question's time limit, the answer is saved but not evaluated and receives zero.

### E. Finish and aggregate scores

When the last question is completed, the frontend calls `POST /api/interview/finish`. The backend averages question scores and each of the three evaluation dimensions, marks the interview as completed, saves it, and returns the report data.

The report contains:

- Overall score out of 10
- Average confidence
- Average communication
- Average correctness
- Per-question score and feedback

The frontend uses these values to display the analytics view and create a PDF.

## 7. Authentication and user session

### Frontend sign-in

Firebase handles the Google popup. The frontend sends the user's name and email to the backend and stores the returned user document in Redux.

### Backend session

The backend signs a JWT containing `userId`, then sets a cookie named `token`. The `isAuth` middleware reads the cookie, verifies the JWT using `JWT_SECRET`, and attaches the ID to `req.userId`. Protected routes use that ID to find the user's data.

### Logout

The frontend calls `GET /api/auth/logout`; the backend clears the `token` cookie.

### User profile and credits

`GET /api/user/current-user` returns the current user's database record. The user record includes name, email, and credit balance.

## 8. Credits and payment flow

### Credit rules in the code

- A newly created user starts with **100 credits**.
- Generating an interview requires **at least 50 credits** and deducts 50.
- The Pricing page displays these packages:

| Plan | Displayed price | Credits displayed |
|---|---:|---:|
| Free | ₹0 | 100 |
| Starter Pack | ₹100 | 150 |
| Pro Pack | ₹500 | 650 |

The free plan is a displayed default; the payment handler is only used for the paid plans.

### Razorpay purchase flow

1. The frontend sends the selected plan ID, amount, and credit quantity to `POST /api/payment/order`.
2. The backend creates a Razorpay order in INR and saves a payment record with status `created`.
3. Razorpay Checkout opens in the browser.
4. After checkout, the frontend sends the order ID, payment ID, and signature to `POST /api/payment/verify`.
5. The backend calculates the expected HMAC SHA-256 signature using the Razorpay secret and compares it with the supplied signature.
6. If valid, the payment record is marked `paid` and the purchased credits are added to the user's account.

Payment records store the user, plan, amount, credit quantity, Razorpay order/payment IDs, and status.

## 9. Interview history and reports

### Interview History

The history endpoint returns only the current user's interviews, sorted newest first. The UI displays the role, experience, mode, date, score, and status. Selecting a row opens the report for that interview.

### Report page

The report page loads a saved interview using its ID. The report component shows the overall score, the three evaluation dimensions, and question-level results. It also offers **Download PDF**, which generates the PDF locally in the browser.

The PDF includes the overall score, skill averages, general advice based on the score band, and a table of questions, scores, and feedback.

## 10. Backend API reference

All routes are mounted under the `/api` prefix. The server defaults to port `6000`. **Important:** the supplied `client/src/App.jsx` currently hardcodes the API base URL to `http://localhost:8000`, so the frontend and backend defaults do not match. Fix this before running the project locally. Protected routes require the `token` cookie.

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/auth/google` | No | Find/create user and set session cookie |
| GET | `/api/auth/logout` | No | Clear session cookie |
| GET | `/api/user/current-user` | Yes | Return current user's profile and credits |
| POST | `/api/interview/resume` | Yes | Upload and analyze a PDF resume |
| POST | `/api/interview/generate-questions` | Yes | Generate and save five interview questions; deduct credits |
| POST | `/api/interview/submit-answer` | Yes | Evaluate and save an answer |
| POST | `/api/interview/finish` | Yes | Calculate and save final interview result |
| GET | `/api/interview/get-interview` | Yes | List current user's interview history |
| GET | `/api/interview/report/:id` | Yes | Retrieve a saved interview report |
| POST | `/api/payment/order` | Yes | Create a Razorpay order and payment record |
| POST | `/api/payment/verify` | Yes | Verify payment signature and add credits |

### Common request/response behavior

The API uses JSON for normal request and response bodies. Resume upload uses `multipart/form-data` with a field named `resume`. The frontend uses `withCredentials: true` for requests that need the session cookie.

## 11. Database design

The application defines three Mongoose models.

### User

| Field | Meaning |
|---|---|
| `name` | User's display name |
| `email` | Unique email address |
| `credits` | Available interview credits; defaults to 100 |
| `createdAt`, `updatedAt` | Automatically maintained timestamps |

### Interview

An interview belongs to a user and stores role, experience, mode (`HR` or `Technical`), optional resume text, questions, final score, and status (`Incompleted` or `completed`).

Each question stores its text, difficulty, time limit, submitted answer, feedback, overall question score, and confidence/communication/correctness values.

### Payment

A payment record belongs to a user and stores the plan ID, amount, credits, Razorpay order ID, Razorpay payment ID, and status (`created`, `paid`, or `failed`).

## 12. Project structure

The main application is in `3.interviewIQ/`.

```text
InterviewAI/
├── package.json
└── 3.interviewIQ/
    ├── client/
    │   ├── package.json
    │   ├── index.html
    │   └── src/
    │       ├── App.jsx
    │       ├── components/
    │       │   ├── AuthModel.jsx
    │       │   ├── Navbar.jsx
    │       │   ├── Footer.jsx
    │       │   ├── Step1SetUp.jsx
    │       │   ├── Step2Interview.jsx
    │       │   ├── Step3Report.jsx
    │       │   └── Timer.jsx
    │       ├── pages/
    │       │   ├── Home.jsx
    │       │   ├── Auth.jsx
    │       │   ├── InterviewPage.jsx
    │       │   ├── InterviewHistory.jsx
    │       │   ├── InterviewReport.jsx
    │       │   └── Pricing.jsx
    │       ├── redux/
    │       │   ├── store.js
    │       │   └── userSlice.js
    │       └── utils/firebase.js
    └── server/
        ├── index.js
        ├── config/
        │   ├── connectDb.js
        │   └── token.js
        ├── controllers/
        │   ├── auth.controller.js
        │   ├── user.controller.js
        │   ├── interview.controller.js
        │   └── payment.controller.js
        ├── middlewares/
        │   ├── isAuth.js
        │   └── multer.js
        ├── models/
        │   ├── user.model.js
        │   ├── interview.model.js
        │   └── payment.model.js
        ├── routes/
        │   ├── auth.route.js
        │   ├── user.route.js
        │   ├── interview.route.js
        │   └── payment.route.js
        └── services/
            ├── openRouter.service.js
            └── razorpay.service.js
```

### How the backend files are organized

- **Routes** map URLs to controller functions.
- **Controllers** contain the application workflow and request handling.
- **Models** describe the MongoDB document structure.
- **Middleware** handles shared tasks such as session validation and file upload.
- **Services** wrap external providers such as OpenRouter and Razorpay.
- **Config** contains database connection and JWT creation logic.

## 13. Run the project locally

### Prerequisites

Install:

- Node.js and npm
- MongoDB (local instance or a MongoDB Atlas connection)
- A Firebase project configured for Google sign-in
- An OpenRouter API key
- Razorpay test credentials if you want to test checkout

### 1. Configure environment variables

Create the required `.env` files in the client and server directories. Use the variable names listed in the next section. Do not commit real credentials to source control.

### 2. Install and start the backend

Open a terminal:

```bash
cd InterviewAI/3.interviewIQ/server
npm install
npm run dev
```

The server starts on port `6000` unless `PORT` is configured. It connects to MongoDB using `MONGODB_URL`.

### 3. Install and start the frontend

Open a second terminal:

```bash
cd InterviewAI/3.interviewIQ/client
npm install
npm run dev
```

Vite normally serves the frontend at `http://localhost:5173`, which is the origin allowed by the current backend CORS configuration.

### 4. Open the app

Visit `http://localhost:5173` in a browser. Sign in with Google, then start an interview.

### 5. Build the frontend

```bash
cd InterviewAI/3.interviewIQ/client
npm run build
```

The frontend package also provides `npm run lint` and `npm run preview`.

## 14. Environment variables and external services

Set these variables locally. The archive includes environment files; **do not copy their secret values into documentation, screenshots, public repositories, or client-side code.** If any real keys were exposed in a shared archive, rotate them.

### Server `.env`

```dotenv
PORT=6000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Client `.env`

```dotenv
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
VITE_SERVER_URL=http://localhost:6000
```

The supplied `client/src/App.jsx` currently hardcodes `http://localhost:8000` and does not read `VITE_SERVER_URL`. Either change the hardcoded value to match the backend (default `http://localhost:6000`) or update the backend `PORT` to `8000`; then move the URL to `VITE_SERVER_URL` if you want environment-based configuration. Firebase's remaining project configuration is currently defined in `client/src/utils/firebase.js`. The Razorpay key ID is used in the browser to open Checkout; the key secret must remain server-side.

## 15. Important implementation details and limitations

These points describe the current source code and are worth understanding before presenting the project or deploying it:

1. **AI-generated output is parsed as JSON.** Resume analysis and answer evaluation use `JSON.parse`, so malformed model output can fail the request. The OpenRouter service currently selects `openai/gpt-4o-mini`.
2. **Question generation is prompt-guided, not a separate adaptive model.** The prompt asks for five questions with an easy/easy/medium/medium/hard progression. The saved time limits are 60, 60, 90, 90, and 120 seconds.
3. **Voice features run in the browser.** The project uses speech synthesis and the browser's `webkitSpeechRecognition` interface; availability and behavior can vary by browser. The backend evaluates submitted text rather than audio.
4. **Interview credit deduction happens at question generation.** The backend checks for 50 credits and deducts 50 after it receives AI-generated questions.
5. **The UI's advertised plan benefits are not all separate backend features.** The current payment backend records a plan and credits; it does not implement different AI models or priority queues for each plan.
6. **Check account and interview ownership before production.** The current report and answer controller look up interviews by ID, and the report route does not verify that the interview belongs to the authenticated user. Add ownership checks before exposing the service publicly.
7. **Verify Google identity on the server before production.** The current Google-auth endpoint accepts a name and email from the frontend and does not verify a Firebase ID token server-side. A production implementation should verify the token before trusting the identity.
8. **Review session cookie settings for deployment.** The current cookie configuration is for local development and includes `secure: false`; production should use HTTPS and appropriately configured secure cookie settings, plus matching CORS settings.
9. **Validate payment plan values on the backend.** The order endpoint currently accepts amount and credit quantity from the request body. In production, derive these values from a server-side plan table rather than trusting client-supplied amounts.
10. **Protect payment and interview endpoints against abuse.** Add robust input validation, authorization checks, rate limits, and appropriate error handling before public deployment.
11. **Resume file handling is temporary.** The uploaded PDF is stored on the server and deleted after successful parsing or in the error path. Do not treat the public directory as permanent resume storage.
12. **The server CORS origin is currently fixed to localhost.** Update it to the deployed frontend origin when deploying.

These are implementation observations, not a claim that the application has been penetration-tested or production-hardened.

## 16. Quick glossary

- **API:** A defined way for the frontend and backend to exchange requests and responses.
- **JWT:** A signed token used here to identify the signed-in application user.
- **Middleware:** Backend code that runs before a route's controller, such as checking the session.
- **Model:** A schema describing the structure of data stored in MongoDB.
- **Prompt:** Instructions and context sent to the AI model.
- **Speech synthesis:** Browser functionality that reads text aloud.
- **Speech recognition:** Browser functionality that converts spoken words into text.
- **Credit:** The application's usage unit. In this implementation, one interview generation costs 50 credits.
- **Payment signature:** A cryptographic value used by the backend to check that a Razorpay payment response matches the expected order/payment data.

---

**In one sentence:** InterviewIQ.AI is a React and Express interview-practice application that uses AI to generate and evaluate interview questions, stores results in MongoDB, and provides history, reports, and credit purchases.


---

# Source-code verification and deeper technical walkthrough

The following sections were added after rechecking the supplied `InterviewAI.zip` archive against this README. They explain the implementation that is actually present in the source files, rather than treating every sentence on the landing page as a completed backend capability.

## 17. Important source-code corrections

A few details in the earlier documentation needed clarification:

1. **Frontend/backend URL mismatch:** `client/src/App.jsx` currently hardcodes `ServerUrl` as `http://localhost:8000`, while `server/index.js` starts Express on port `6000` by default. The backend CORS configuration allows `http://localhost:5173`. Unless the backend is separately configured to run on port `8000`, the frontend requests will not reach the server. Choose one backend port and use it consistently. For example, either change the frontend URL to `http://localhost:6000`, or set the backend `PORT=8000`.
2. **The frontend does not currently read `VITE_SERVER_URL`:** the earlier environment-variable section suggested that it did. In the supplied `App.jsx`, the API URL is a hardcoded constant. If you want environment-based configuration, replace that constant with `import.meta.env.VITE_SERVER_URL`.
3. **No adaptive follow-up question engine is implemented:** the home page marketing text mentions smart follow-ups and adaptive difficulty, but the backend generates a fixed set of five questions before the interview begins. The next question is not generated from the candidate's previous answer.
4. **The avatar is a local video, not a live AI avatar:** `Step2Interview.jsx` imports `male-ai.mp4` and `female-ai.mp4`. It plays one of these local video assets while browser speech synthesis speaks. There is no live video-generation service or real-time avatar streaming connection in the supplied code.
5. **Speech is processed in the browser:** speech recognition converts the candidate's voice into text in the browser. The backend receives the resulting text in the `answer` field; it does not receive or analyze an audio recording.
6. **Authentication has a production-security gap:** Firebase is used for the Google sign-in UI, but the backend `/api/auth/google` endpoint receives `name` and `email` from the client and does not verify a Firebase ID token. The cookie options in `auth.controller.js` use `http: true`; this is not the `httpOnly` cookie option. Do not describe the current implementation as server-verified Google authentication or as using an HttpOnly cookie.
7. **The timer is primarily frontend-controlled:** the browser sends `timeTaken` to `/submit-answer`, and the backend compares it with the stored question limit. The backend does not independently measure elapsed time using a server-side start timestamp.
8. **Credit deduction is not implemented as an atomic reservation:** the generation controller reads the user's credit balance, checks it, calls the AI, then subtracts 50 and saves the user. There is no database transaction or atomic conditional decrement in the current code. Avoid claiming that simultaneous requests are protected against double spending.
9. **Payment plan values originate in the browser:** the frontend sends `planId`, `amount`, and `credits`; the backend uses those values when creating the order and payment record. The payment signature is checked, but the server does not independently map a trusted plan ID to a fixed price and credit quantity.
10. **Ownership checks are incomplete:** the interview list is filtered by `req.userId`, but `submitAnswer`, `finishInterview`, and `getInterviewReport` fetch an interview by ID without checking that its `userId` belongs to the logged-in user. This must be fixed before public deployment.

## 18. Frontend architecture: how the React application works

The frontend is a single-page React application. It is divided into route-level pages and smaller reusable components.

### Application startup

The entry point is `client/src/main.jsx`.

1. `createRoot` mounts the React application into the HTML element with the ID `root`.
2. `BrowserRouter` enables URL-based navigation without reloading the entire page.
3. Redux's `Provider` makes the configured Redux store available to components.
4. `App` defines the routes and performs the initial user-session check.

### Routes and their responsibilities

| Route | Page/component | Responsibility |
|---|---|---|
| `/` | `Home.jsx` | Landing page, feature introduction, and navigation to interview/history |
| `/auth` | `Auth.jsx` | Google sign-in screen |
| `/interview` | `InterviewPage.jsx` | Controls the three interview stages |
| `/history` | `InterviewHistory.jsx` | Displays the signed-in user's interview records |
| `/pricing` | `Pricing.jsx` | Displays credit packages and starts checkout |
| `/report/:id` | `InterviewReport.jsx` | Fetches and displays a saved interview report |

### Redux state management

The Redux store is created in `redux/store.js`. It registers one reducer named `user`, implemented in `redux/userSlice.js`.

The user slice contains:

- `userData`: the current application user object, or `null` when no user is loaded.
- `setUserData`: an action used to set or clear the user object.

Components use `useSelector` to read the current user and `useDispatch` to update it. For example, the navigation bar reads the user's name and credit balance from Redux. After question generation, `Step1SetUp.jsx` updates the Redux credit balance using the `creditsLeft` value returned by the backend. After a successful payment, `Pricing.jsx` replaces the Redux user object with the updated user returned by payment verification.

Redux is client-side state. MongoDB remains the persistent source of user and credit data; refreshing the page does not make Redux itself the database. `App.jsx` calls `/api/user/current-user` on startup to reload the user from the server using the session cookie.

### Interview page state machine

`InterviewPage.jsx` controls the interview flow with two pieces of React state:

- `step`: current screen number (`1`, `2`, or `3`).
- `interviewData`: the data passed from one stage to the next.

The flow is:

```text
InterviewPage
    |
    +-- Step 1: Step1SetUp
    |       Collect role, experience, mode, optional resume
    |       Call backend to generate questions
    |       Return interviewId + questions + userName
    |
    +-- Step 2: Step2Interview
    |       Conduct the five-question session
    |       Submit answers and receive feedback
    |       Request final result
    |
    +-- Step 3: Step3Report
            Display scores, chart, question feedback
            Allow PDF export
```

This is a frontend navigation/state flow. The saved interview itself is maintained by the backend in MongoDB.

## 19. Detailed interview setup and resume processing

The setup component is `client/src/components/Step1SetUp.jsx`.

### Manual setup

The component maintains local React state for:

- `role`: target job role, such as Software Engineer.
- `experience`: experience description supplied by the candidate.
- `mode`: `Technical` or `HR`; defaults to `Technical`.
- `resumeFile`: selected PDF file.
- `projects` and `skills`: extracted arrays returned by resume analysis.
- `resumeText`: extracted text from the PDF.
- `analysisDone`, `analyzing`, and `loading`: UI state for upload and question generation.

The candidate can enter role and experience manually. Resume upload is optional.

### Resume upload: exact communication path

```text
Candidate selects a PDF
        |
        v
Step1SetUp.jsx creates FormData
        |
        | field name: "resume"
        | Axios POST + withCredentials
        v
POST /api/interview/resume
        |
        v
isAuth middleware checks token cookie
        |
        v
Multer upload.single("resume")
        |
        | stores file temporarily in public/
        | maximum configured size: 5 MB
        v
analyzeResume controller
        |
        v
pdfjs-dist extracts text from every PDF page
        |
        v
Whitespace is normalized
        |
        v
askAi(messages) -> OpenRouter -> GPT-4o-mini
        |
        v
AI returns JSON: role, experience, projects, skills
        |
        v
Backend parses JSON and removes temporary PDF
        |
        v
Frontend fills setup state and displays extracted projects/skills
```

The backend sends two messages to the AI service for this operation:

- A `system` message instructing the model to extract a strict JSON structure.
- A `user` message containing the extracted resume text.

The backend returns `role`, `experience`, `projects`, `skills`, and `resumeText`. The frontend uses these values to prefill the form and later includes them in the question-generation request.

**Important distinction:** the PDF is not saved as a permanent resume document in the User model. The controller reads it, extracts text, asks the AI to structure some fields, and deletes the temporary file on the success path. The extracted text is then sent with the interview-generation request and stored in the Interview document as `resumeText`.

## 20. AI integration: OpenRouter and prompt/response flow

The integration is centralized in `server/services/openRouter.service.js`.

### Why there is a service file

Controllers should not need to repeat the HTTP request setup every time they call the AI provider. The `askAi(messages)` function provides one reusable interface.

It performs these operations:

1. Checks that `messages` is a non-empty array.
2. Sends an HTTP `POST` request using Axios.
3. Calls `https://openrouter.ai/api/v1/chat/completions`.
4. Specifies the model `openai/gpt-4o-mini`.
5. Adds the `Authorization: Bearer ...` header using `OPENROUTER_API_KEY`.
6. Sets the content type to JSON.
7. Reads `choices[0].message.content` from the provider response.
8. Throws an error if the response content is missing or empty.
9. Logs provider error details on the server and throws a general AI API error to the controller.

The `messages` array follows the chat-completion message structure. A `system` message describes the role, rules, and expected output of the model. A `user` message supplies the candidate-specific content.

### The three AI use cases

| Use case | Input sent to AI | Expected output | What the application does with it |
|---|---|---|---|
| Resume analysis | Extracted PDF text | JSON with role, experience, projects, skills | Parses fields and pre-fills interview setup |
| Question generation | Role, experience, HR/Technical mode, resume text, projects, skills | Five questions, one per line | Splits the text into lines and stores questions |
| Answer evaluation | Current question and candidate's text answer | JSON scores and feedback | Saves scores/feedback in the question subdocument |

### Question generation prompt and parsing

The system prompt asks the model to behave like a professional human interviewer and produce exactly five single-sentence questions. It requests 15–25 words per question and specifies this difficulty sequence:

- Question 1: easy
- Question 2: easy
- Question 3: medium
- Question 4: medium
- Question 5: hard

The user prompt includes the candidate's role, experience, interview mode, projects, skills, and resume text. If projects, skills, or resume text are missing, the backend substitutes `None`.

The controller expects newline-separated output. It trims each line, removes empty lines, and takes at most five lines. It then assigns the difficulty and time limit by question index. This is simple text parsing, not schema-validated structured output. The current code checks that at least one question exists, but it does not fully validate that exactly five valid questions were returned.

### Answer evaluation prompt

For each submitted answer, the controller sends:

- The exact question text from the saved interview.
- The candidate's answer text.

The system prompt asks the model to score three dimensions from 0 to 10:

- **Confidence:** clarity and confident presentation.
- **Communication:** how understandable and well-expressed the answer is.
- **Correctness:** accuracy, relevance, and completeness.

It requests `finalScore` as the rounded average of the three dimensions and asks for feedback of 10–15 words. The model is instructed to return only JSON. The controller parses the response with `JSON.parse` and saves the returned values.

The scores are AI-generated assessments based on the prompt; they are not produced by a deterministic test suite or a domain-specific answer key.

## 21. Voice interview: browser APIs, video assets, and timing

The interview screen is implemented in `Step2Interview.jsx`, with the circular timer in `Timer.jsx`.

### Text-to-speech

The application uses the browser's Web Speech API:

- `window.speechSynthesis` provides text-to-speech.
- `SpeechSynthesisUtterance` represents the text to speak.
- `speechSynthesis.getVoices()` retrieves voices installed or exposed by the browser/operating system.
- `speechSynthesis.speak()` starts speaking.
- `speechSynthesis.cancel()` cancels any current speech.

The component searches available voices by names containing terms such as `zira`, `samantha`, or `female`. If it does not find one, it tries names containing `david`, `mark`, or `male`. If neither search succeeds, it selects the first available voice. This is a name-based heuristic; it does not guarantee the actual gender or accent of a voice.

The utterance is configured with a slightly slower rate (`0.92`), pitch (`1.05`), and full volume. The code inserts pauses after commas and periods to make the spoken text sound less rushed.

The app speaks an introductory greeting, a short explanation of the interview, each question, a short transition between questions, and the feedback returned by the backend.

### Speech-to-text

The component checks for `webkitSpeechRecognition` in the browser. If available, it creates a recognition instance with:

- Language: `en-US`
- `continuous = true`
- `interimResults = false`

When a final recognition result arrives, its transcript is appended to the answer text using React state. The user can also type directly into the textarea. The microphone control starts or stops recognition.

This browser implementation is not universally supported. The `webkit` prefix is a compatibility limitation, and the app does not upload raw microphone audio to Express or OpenRouter.

### Local avatar video

The component imports two local assets:

- `male-ai.mp4`
- `female-ai.mp4`

It selects one based on the chosen browser voice heuristic. When speech begins, the selected video is played; when speech ends, it is paused and reset. The video is muted because the spoken audio comes from browser speech synthesis. A subtitle panel displays the text currently being spoken.

Therefore, the visible talking-avatar effect is synchronized local video playback plus browser-generated speech. It is not a real-time AI video stream.

### Question timer

Each question object has a `timeLimit` in seconds. The React component initializes `timeLeft` from the first question and uses `setInterval` to decrease it once per second. When the question index changes, the component resets the countdown using that question's limit.

The `Timer.jsx` component calculates:

`percentage = (timeLeft / totalTime) * 100`

It passes this percentage and the remaining seconds to `CircularProgressbar`.

When `timeLeft` reaches zero, `Step2Interview.jsx` calls the same answer-submission function used by the submit button, provided a submission is not already in progress and feedback has not already been received. The backend then compares the submitted `timeTaken` with the question's stored limit.

The timer is a browser-side interaction aid. Because the client sends `timeTaken`, a production system should not rely on that value alone for enforcement; a server-side start time and server-side elapsed-time calculation would be stronger.

### Cleanup

When the interview component is removed, its cleanup effect stops and aborts speech recognition and cancels browser speech synthesis. This prevents the microphone recognizer or speech utterance from continuing after leaving the interview screen.

## 22. Answer submission, saving, and report calculation

### One answer: complete request/response path

```text
Candidate types or dictates an answer
        |
        v
Step2Interview.jsx
        |
        | POST /api/interview/submit-answer
        | interviewId, questionIndex, answer, timeTaken
        | session cookie included
        v
Express interview route
        |
        v
isAuth middleware
        |
        v
submitAnswer controller
        |
        +-- Empty answer?
        |      Save empty answer + score 0 + no-answer feedback
        |
        +-- timeTaken exceeds timeLimit?
        |      Save submitted text + score 0 + timeout feedback
        |
        +-- Otherwise
               |
               v
          askAi(question + answer)
               |
               v
          Parse evaluation JSON
               |
               v
          Update question subdocument
               |
               v
          interview.save() -> MongoDB
        |
        v
Return feedback JSON to browser
        |
        v
Show feedback and speak it aloud
```

The backend stores the answer and evaluation in the corresponding question subdocument. The frontend displays only the returned feedback at this stage; it does not calculate the score itself.

If the answer is empty, the controller sets `score` to zero, sets a no-answer message, and saves an empty string. If the supplied `timeTaken` is greater than the question's `timeLimit`, it stores the answer text but gives it a zero score and timeout feedback. In both cases, the AI evaluation call is skipped.

### Moving to the next question

After feedback appears, the candidate presses **Next Question**. The component clears the answer and feedback state. If another question remains, it speaks a transition phrase and increments `currentIndex`. If the last question has been answered, it calls `/api/interview/finish`.

### Final score calculation

`finishInterview` reads all question subdocuments and calculates four averages:

- Average of question `score` values.
- Average `confidence`.
- Average `communication`.
- Average `correctness`.

For each metric:

`average = sum of that metric across all questions / number of questions`

The backend stores the overall average in `interview.finalScore`, changes status to `completed`, saves the document, and returns the averages rounded to one decimal place along with question-wise results.

For unanswered or timed-out questions, fields not explicitly set by those branches retain their schema defaults. The schema defaults for score, confidence, communication, and correctness are zero.

## 23. Reports, visualizations, and PDF generation

The report UI is implemented by `Step3Report.jsx`.

### Data shown on the report

The component receives a report object containing:

- `finalScore`
- `confidence`
- `communication`
- `correctness`
- `questionWiseScore`

It presents:

1. **Overall performance:** a circular progress bar based on `finalScore / 10`.
2. **Skill evaluation:** confidence, communication, and correctness values, each displayed with a progress bar.
3. **Performance trend:** a Recharts area chart with one data point per question (`Q1`, `Q2`, and so on).
4. **Question breakdown:** the question, its score, and its feedback.

The performance labels are selected by frontend conditions:

- Score at least 8: “Ready for job opportunities.”
- Score at least 5 but below 8: “Needs minor improvement before interviews.”
- Below 5: “Significant improvement required.”

These are presentation labels written in the frontend; they are not separate AI-generated recommendations.

### Saved report retrieval

When a history item is selected, the browser navigates to `/report/:id`. `InterviewReport.jsx` reads the ID using `useParams`, calls `GET /api/interview/report/:id`, and passes the returned data to `Step3Report`.

### PDF export

PDF creation runs in the browser using `jsPDF` and `jspdf-autotable`. It creates an A4 portrait document containing:

- Report title.
- Final score.
- Confidence, communication, and correctness.
- Advice selected from a score band.
- A table containing question number, question text, score, and feedback.

The PDF is generated locally in the user's browser and saved as `AI_Interview_Report.pdf`. The backend does not create or store this PDF.

## 24. Credits and Razorpay: detailed transaction communication

### Creating an order

When a candidate selects a paid plan and proceeds to payment, `Pricing.jsx` sends a request to `POST /api/payment/order`. The request body contains `planId`, `amount`, and `credits`, and Axios includes the session cookie.

The `createOrder` controller:

1. Checks that amount and credits are present.
2. Converts rupees to paise using `amount * 100`.
3. Sets currency to `INR`.
4. Creates a receipt string using the current timestamp.
5. Calls `razorpay.orders.create(options)` through the Razorpay SDK.
6. Creates a MongoDB Payment record with the user ID, plan, amount, credits, Razorpay order ID, and `created` status.
7. Returns the Razorpay order object to the browser.

### Opening Razorpay Checkout

The frontend creates a Razorpay Checkout options object with the public key ID, amount, currency, application name, description, and returned order ID. It then creates `new window.Razorpay(options)` and calls `open()`.

When checkout invokes its success handler, the frontend receives the Razorpay order ID, payment ID, and signature. It sends this response to `POST /api/payment/verify`.

### Verifying payment and adding credits

The backend constructs the string:

`razorpay_order_id + "|" + razorpay_payment_id`

It calculates an HMAC SHA-256 digest using `RAZORPAY_KEY_SECRET` and compares the result with the signature received from Razorpay. If they do not match, it rejects the request.

If the signature matches, the controller finds the Payment document using the Razorpay order ID. If the record is already marked `paid`, it returns an “Already processed” response. Otherwise, it saves the payment ID and changes the payment status to `paid`. It then increments the user's credit balance using MongoDB's `$inc` update operator and returns the updated user document.

The frontend dispatches `setUserData` with that returned user, displays a success message, and navigates back to the home page.

**What this flow protects:** the server checks the Razorpay signature before adding credits and checks whether the payment record is already marked paid.

**What still needs improvement:** the order creation endpoint trusts the amount and credit count sent by the browser. Also, the payment status update and credit increment are separate database operations rather than one transaction. Production code should validate plans on the server, use a database transaction or another reliable idempotent credit ledger, and validate payment ownership/order association.

## 25. Backend request lifecycle and communication concepts

The backend uses Express routes, middleware, controllers, services, and Mongoose models. A typical protected request follows this sequence:

```text
React component
    |
    | Axios HTTP request
    | JSON body or multipart/form-data
    | browser sends token cookie
    v
Express application (server/index.js)
    |
    | CORS middleware
    | express.json() / cookieParser()
    v
Route file
    |
    | isAuth middleware (for protected endpoints)
    v
Controller
    |
    +---- Mongoose model ----> MongoDB
    |
    +---- OpenRouter service -> OpenRouter API -> AI model
    |
    +---- Razorpay SDK -------> Razorpay API
    |
    v
HTTP response (usually JSON)
    |
    v
Axios promise resolves/rejects
    |
    v
React state / Redux update / UI render
```

### What each backend layer does

- **`server/index.js`:** creates the Express app, configures CORS, JSON parsing and cookie parsing, mounts routers, starts the server, and invokes the MongoDB connection function.
- **`routes/`:** maps HTTP methods and URL paths to middleware and controller functions.
- **`middlewares/isAuth.js`:** reads the `token` cookie, verifies it with `JWT_SECRET`, places the token's `userId` on `req.userId`, and calls `next()` when verification succeeds.
- **`middlewares/multer.js`:** handles incoming resume file uploads and stores them temporarily on disk.
- **`controllers/`:** implement application workflows such as authentication, resume parsing, question generation, answer evaluation, report calculation, and payment verification.
- **`services/`:** isolate communication with external providers, namely OpenRouter and Razorpay.
- **`models/`:** define the MongoDB document structures and validation rules used by Mongoose.
- **`config/`:** contains MongoDB connection setup and JWT creation.

### HTTP communication used by this project

This application uses normal HTTP request/response communication through Axios and Express. The frontend sends a request to an endpoint and waits for the backend response. The backend may make additional outbound HTTP requests to OpenRouter or Razorpay before returning its response.

There is no WebSocket, Socket.IO, WebRTC, or custom real-time backend channel in the supplied source. The voice interaction is performed locally by browser APIs, while question generation, answer evaluation, history, and payments use HTTP endpoints.

### Cookies and CORS

The backend enables CORS for `http://localhost:5173` and sets `credentials: true`. The frontend Axios calls generally use `{ withCredentials: true }`, which allows the browser to include cookies in cross-origin requests when the browser's cookie rules and server configuration permit it.

The Express app uses `cookie-parser` so `req.cookies` is populated. The authentication middleware reads `req.cookies.token`.

For deployment, the frontend origin, backend URL, HTTPS configuration, cookie `sameSite`/`secure`/`httpOnly` settings, and CORS credentials must be configured consistently.

## 26. MongoDB data relationships and example document shapes

The project uses three Mongoose models.

### User document

```json
{
  "_id": "MongoDB user ObjectId",
  "name": "Candidate Name",
  "email": "candidate@example.com",
  "credits": 100,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

The email field is unique. The credit balance defaults to 100.

### Interview document

```json
{
  "_id": "MongoDB interview ObjectId",
  "userId": "reference to User",
  "role": "Software Engineer",
  "experience": "Fresher",
  "mode": "Technical",
  "resumeText": "Extracted resume text, if supplied",
  "questions": [
    {
      "question": "Explain the purpose of an index in MongoDB.",
      "difficulty": "easy",
      "timeLimit": 60,
      "answer": "Candidate answer",
      "feedback": "Feedback returned by the AI",
      "score": 8,
      "confidence": 8,
      "communication": 9,
      "correctness": 7
    }
  ],
  "finalScore": 8,
  "status": "completed",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

The `questions` field is an array of embedded subdocuments. Each question's answer and evaluation are stored inside the same Interview document. `userId` is an ObjectId reference to the User collection.

### Payment document

```json
{
  "_id": "MongoDB payment ObjectId",
  "userId": "reference to User",
  "planId": "basic",
  "amount": 100,
  "credits": 150,
  "razorpayOrderId": "order identifier",
  "razorpayPaymentId": "payment identifier",
  "status": "paid",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

The Payment model stores a record of the purchase attempt and its Razorpay identifiers. It is separate from the User document; the User document stores the current credit balance.

These examples are explanatory shapes based on the Mongoose schemas. They are not literal records copied from a live database.

## 27. File-by-file responsibility map

### Frontend

| File | Main responsibility |
|---|---|
| `src/main.jsx` | Mount React, BrowserRouter, and Redux Provider |
| `src/App.jsx` | Define routes, API base URL, and restore current user |
| `src/utils/firebase.js` | Initialize Firebase and GoogleAuthProvider |
| `src/redux/store.js` | Configure Redux store |
| `src/redux/userSlice.js` | Store current user data |
| `src/pages/Home.jsx` | Landing page and entry points |
| `src/pages/Auth.jsx` | Google sign-in UI and Firebase popup |
| `src/pages/InterviewPage.jsx` | Switch between setup, interview, and report stages |
| `src/pages/InterviewHistory.jsx` | Fetch and display interview history |
| `src/pages/InterviewReport.jsx` | Fetch a saved report by route ID |
| `src/pages/Pricing.jsx` | Display plans and start Razorpay Checkout |
| `src/components/Step1SetUp.jsx` | Collect setup details and upload/analyze resume |
| `src/components/Step2Interview.jsx` | Voice interaction, local avatar video, timer, answer submission |
| `src/components/Step3Report.jsx` | Analytics UI and client-side PDF export |
| `src/components/Timer.jsx` | Circular countdown visualization |
| `src/components/Navbar.jsx` | User menu, credit balance, history navigation, logout |
| `src/components/AuthModel.jsx` | Display authentication in a modal |
| `src/components/Footer.jsx` | Footer UI |

### Backend

| File | Main responsibility |
|---|---|
| `server/index.js` | Configure and start Express |
| `server/config/connectDb.js` | Connect Mongoose to MongoDB |
| `server/config/token.js` | Sign JWT tokens |
| `server/routes/auth.route.js` | Authentication routes |
| `server/routes/user.route.js` | Current-user route |
| `server/routes/interview.route.js` | Resume, interview, answer, finish, history, and report routes |
| `server/routes/payment.route.js` | Payment order and verification routes |
| `server/controllers/auth.controller.js` | Find/create user, set cookie, logout |
| `server/controllers/user.controller.js` | Return current user |
| `server/controllers/interview.controller.js` | Resume parsing, question generation, evaluation, aggregation, history/report retrieval |
| `server/controllers/payment.controller.js` | Create order, verify signature, update payment, add credits |
| `server/middlewares/isAuth.js` | Verify JWT cookie and attach user ID |
| `server/middlewares/multer.js` | Configure temporary resume upload |
| `server/models/user.model.js` | User schema |
| `server/models/interview.model.js` | Interview and embedded question schemas |
| `server/models/payment.model.js` | Payment schema |
| `server/services/openRouter.service.js` | Send chat-completion requests to OpenRouter |
| `server/services/razorpay.service.js` | Initialize Razorpay SDK |

## 28. Interview explanation: how to describe the project clearly

A technically accurate explanation you can use in a project discussion:

> “InterviewIQ.AI is a React and Node.js application for AI-assisted mock interviews. The frontend is built with React and Vite, and I use React Router for navigation and Redux Toolkit to maintain the logged-in user's state. Users sign in through a Firebase Google popup, after which the frontend calls my Express backend to create or retrieve their application account. The backend issues a JWT in a cookie, and protected API routes use middleware to verify that token.
>
> “For interview setup, a candidate can manually enter their role and experience or upload a PDF resume. Multer handles the upload, PDF.js extracts its text, and I send that text to an AI model through OpenRouter using Axios. The model returns structured resume information such as role, experience, projects, and skills. I use that information as context when generating five questions with a fixed easy-to-hard progression.
>
> “During the interview, the browser uses speech synthesis to read the questions and speech recognition to convert the candidate's spoken response into text. The candidate can also type an answer. The frontend sends the text answer, question index, interview ID, and elapsed time to the Express API. The backend sends the question and answer to the AI model for confidence, communication, and correctness scores, then stores the answer and feedback in MongoDB.
>
> “After all five questions, the backend calculates average scores and marks the interview completed. The report page displays the overall score, skill scores, a question-wise chart, and feedback. The user can also download a PDF generated in the browser. For monetization, I use Razorpay orders and verify the payment signature on the backend before adding credits to the user's account.”

### Follow-up questions you should be ready for

- Why did you use Redux Toolkit instead of passing user data through every component?
- What is the difference between Firebase authentication and your application's JWT session?
- Why does the frontend send cookies with `withCredentials: true`?
- What does Multer do, and why is the PDF stored temporarily?
- How does PDF.js extract text from a PDF?
- Why did you create a separate OpenRouter service instead of calling Axios directly in every controller?
- What is the difference between a system message and a user message in the AI prompt?
- How do you turn the AI's text response into question records?
- How are confidence, communication, correctness, and final score calculated?
- Why are answers stored as embedded question subdocuments inside an Interview document?
- How does the frontend timer interact with the backend?
- What does the Razorpay signature verify?
- Why is `$inc` used when adding credits?
- What happens if the AI provider returns invalid JSON?
- What would you change to make credit deduction, payment processing, and authorization safer?

## 29. Recommended fixes before presenting this as production-ready

These are recommendations based on gaps visible in the current source. They are not features already implemented.

1. **Fix the API port mismatch** between `App.jsx` (`8000`) and the backend default (`6000`), and move the URL into a frontend environment variable.
2. **Verify Firebase ID tokens on the backend.** Do not trust a client-supplied name/email as proof of identity.
3. **Set secure cookie options correctly.** Use `httpOnly`, `secure` in HTTPS deployments, and an appropriate `sameSite` policy.
4. **Add ownership checks** to answer submission, interview finish, and report retrieval. Confirm `interview.userId` matches `req.userId`.
5. **Validate request bodies and indexes.** Check interview existence, question index bounds, answer types/length, and allowed mode values before accessing or modifying documents.
6. **Make credit deduction atomic.** Use a conditional atomic update or transaction so two concurrent requests cannot both spend the same balance.
7. **Use a server-side plan catalogue.** The server should derive price and credits from a trusted plan ID, not from browser-supplied amounts.
8. **Make payment fulfillment transactional and idempotent.** Update payment status and credit balance as one reliable operation, and validate that the order belongs to the current user.
9. **Use a Razorpay webhook** for server-to-server payment confirmation, with signature verification and duplicate-event handling.
10. **Validate AI output.** Use schema validation for resume extraction and answer evaluation; handle malformed JSON, unexpected scores, missing fields, and model refusal/error responses.
11. **Improve question-generation parsing.** Validate that exactly five non-empty questions were generated before charging credits and saving the interview.
12. **Make interview timing server-verifiable.** Store question start timestamps or a session start time on the server instead of trusting only client-reported elapsed time.
13. **Add rate limiting and upload validation.** Check file type/content, size, request frequency, and AI-provider usage.
14. **Avoid exposing detailed internal errors to clients.** Log diagnostic details on the server and return safe error messages.
15. **Configure CORS and secrets for deployment.** Keep OpenRouter and Razorpay secret keys exclusively on the backend and use HTTPS.

---

**Verified implementation summary:** The current project is a React/Vite frontend communicating with an Express API over HTTP. MongoDB stores users, interviews, embedded question evaluations, and payment records. OpenRouter is called from the backend for resume extraction, question generation, and answer evaluation. Firebase provides the Google sign-in popup, JWT cookies represent the app session, browser speech APIs handle voice interaction, local MP4 assets provide the avatar visual, and Razorpay handles paid credit orders. The current source does not implement WebSockets, dynamic follow-up generation, server-side audio analysis, or a live AI avatar.

