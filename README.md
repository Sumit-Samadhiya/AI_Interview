# InterviewIQ

InterviewIQ is an AI-powered interview preparation platform designed to help users practice interviews confidently, receive smart feedback, and improve their performance over time.

Built by Sumit Samadhiya, this project combines a modern React frontend with a Node.js/Express backend and AI-driven interview evaluation to deliver a complete mock interview experience.

![InterviewIQ](https://img.shields.io/badge/Status-Active-success) ![React](https://img.shields.io/badge/React-19-blue) ![Vite](https://img.shields.io/badge/Vite-7-646CFF) ![Node.js](https://img.shields.io/badge/Node.js-Express-339933) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248)

## 🚀 Overview

InterviewIQ provides a smooth and interactive way to prepare for real-world interviews through:

- Role-based mock interviews
- AI-assisted question flow
- Performance reports and insights
- Interview history tracking
- Resume-based interview customization
- Credit-based interview usage with payment integration

The platform is built for learners, job seekers, and professionals who want to sharpen their communication, confidence, and technical interview skills.

## ✨ Features

- User authentication and profile management
- Personalized interview setup by role and experience level
- AI-powered interview questions and intelligent follow-ups
- Time-based mock interview simulation
- Detailed report generation with strengths and improvement areas
- Downloadable PDF reports
- Interview history and progress tracking
- Razorpay-based credit/packages for extended usage

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Redux Toolkit
- Tailwind CSS
- React Router
- Axios
- Framer Motion / Motion
- Recharts
- Firebase

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Cookie-based auth
- Multer for file handling
- Razorpay integration
- OpenRouter AI integration

## 📁 Project Structure

```bash
interviewIQ/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── utils/
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── package.json
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SumitSamadhiya/Ai_Interview.git
cd Ai_Interview
```

### 2. Install dependencies

#### Frontend
```bash
cd client
npm install
```

#### Backend
```bash
cd ../server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder with the following variables:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Create a `.env` file inside the client folder for the frontend Razorpay key:

```env
VITE_RAZORPAY_KEY_ID=your_public_razorpay_key
```

### 4. Run the app

#### Start the backend
```bash
cd server
npm run dev
```

#### Start the frontend
```bash
cd client
npm run dev
```

Open your browser and visit:

```bash
http://localhost:5173
```

## 🧠 How It Works

1. Sign up or log in to the platform.
2. Choose an interview role and experience level.
3. Start a mock interview session.
4. Answer questions and receive AI-driven follow-ups.
5. Review your interview report and performance insights.
6. Use credits/packages for additional interview sessions.

## 📌 Future Improvements

- Voice-based real-time interview analysis
- More advanced AI scoring models
- Resume parsing and smarter question generation
- Leaderboard and streak tracking
- Admin dashboard for managing content and plans

## 🤝 Contributing

Contributions are welcome. If you want to improve the project:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## 📬 Contact

For questions, suggestions, or collaboration opportunities, feel free to reach out through the GitHub profile:

- GitHub: SumitSamadhiya

## 📝 Note

This README is designed to make the project easy to understand, run, and contribute to