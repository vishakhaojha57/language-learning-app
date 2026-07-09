# 🌍 Interactive Language Learning Application (French & German)

An interactive, full-stack language learning web application designed for beginners to learn foundational French and German. The platform features user authentication, structured categorical lessons, dynamic quiz evaluations, and persistent progress tracking via a complete Mongoose-backed REST API architecture.

---

## 🚀 Key Features

* **Secure Authentication:** User registration and login utilizing encrypted passwords (`bcrypt`) and secure Session/API Token guards via JSON Web Tokens (`JWT`).
* **Dynamic Lesson Filtering:** Serves tailored beginner courses (Greetings, Numbers, Colors, Food/Drinks, Common Phrases) dynamically segregated based on the user's selected language.
* **Interactive Evaluation Engine:** Live multi-stage quizzes paired with automated serverside grading logic to compute immediate response percentage scores.
* **Persistent Progress Tracking:** Standalone and automated progress upsert routines that log milestones, completion flags, and cumulative performance scores into MongoDB Atlas.
* Built a modern, high-contrast user dashboard using Emerald Green styling

---

## 🛠️ Technology Stack

* **Frontend:** React.js, Vite, React Router DOM, Axios, Tailwind CSS / Custom CSS.
* **Backend:** Node.js, Express.js (REST API Architecture).
* **Database:** MongoDB Atlas (Cloud NoSQL Database), Mongoose ODM.
* **Security:** Bcrypt, JWT (JSON Web Tokens).

---

## 📂 Project Structure

The project repository segregates frontend interface components from server-side infrastructure layers:

```text
language-learning-app/
│
├── frontend/                 # React.js application workspace
│   └── src/
│       ├── components/       # Reusable components (e.g., LessonCard)
│       ├── pages/            # View Templates (Login, Register, Dashboard, Quiz)
│       ├── services/         # Axios API connection endpoints
│       └── App.jsx
│
└── backend/                  # Node.js and Express.js server engine
    ├── config/               # Database management and environment attachments
    ├── controllers/          # Endpoint Core Business Logic Handler
    ├── middleware/           # Token Authorization Verification Guards
    ├── models/               # MongoDB Document Schema Schematics
    ├── routes/               # API Router Route Mapping Hooks
    ├── seedData.js           # Initial Lesson/Quiz database entry generator
    └── server.js             # Main system execution file[cite: 1]


🛠️ Installation & Setup Instructions
Follow these steps to download, install, and run this project locally:

1. Clone the Repository
Bash
git clone https://github.com/vishakhaojha57/language-learning-app.git

cd language-learning-app

2. Backend Setup
Open the backend working folder:

Bash
cd backend

Install necessary project packages:

Bash
npm install

Create a .env file in the backend root directory and configure environment flags[cite: 1]:

Code snippet
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/language-app
JWT_SECRET=your_super_secret_jwt_key
Feed the lessons and quizzes data array securely into MongoDB Atlas[cite: 1]:

Bash
node seedData.js

Spin up the native execution daemon to run the server locally:

Bash
npm start

3. Frontend Setup
Open a new terminal instance and jump into the user interface section:

Bash
cd frontend

Install front-facing interface rendering modules:

Bash
npm install

Initialize the development client:

Bash
npm run dev

👥 Team Contributions
Backend Development (Vishakha & Anushka): Engineered the core engine framework, created schema definitions, implemented secure token configurations, and established full API execution pathways across all testing clients[cite: 1].

Frontend Development (Anshika): Styled layout compositions, implemented interactive state frameworks, mapped application routes, and bound interface forms to the dynamic live API paths[cite: 1].
