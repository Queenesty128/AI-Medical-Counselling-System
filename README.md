# AI Medical Counselling Web Application

A modern, production-quality web application featuring a ChatGPT-level UI with a FastAPI backend for AI-powered medical counselling using OpenAI API.

![Stack](https://img.shields.io/badge/Stack-Python%20%7C%20FastAPI%20%7C%20React%20%7C%20Tailwind-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Features

✅ **Modern UI** - ChatGPT-inspired design with React and Tailwind CSS
✅ **AI-Powered Counselling** - OpenAI API integration for intelligent responses
✅ **User Authentication** - Secure JWT-based login and registration
✅ **Conversation History** - Persistent storage with SQLite
✅ **Emotion Detection** - Identifies stress, anxiety, and pain in user messages
✅ **Responsive Design** - Works seamlessly on mobile and desktop
✅ **No Docker/WSL Required** - Pure Python + React stack
✅ **Professional-Grade Code** - Production-ready implementation

## 📋 Prerequisites

- **Python 3.8+** - Installed on your system
- **Node.js 16+** - With npm installed
- **OpenAI API Key** - Get one from [OpenAI Platform](https://platform.openai.com)

## 🚀 Quick Start

### 1. Clone or Extract the Project

```bash
cd "AI medical counselling system"
```

### 2. Backend Setup

#### Install Dependencies

```bash
cd backend
python -m venv venv
```

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

Install Python packages:
```bash
pip install -r requirements.txt
```

#### Configure Environment

Create a `.env` file in the `backend/` directory:

```bash
copy .env.example .env
```

Edit `.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-key-here
SECRET_KEY=your-secret-key-minimum-32-characters
DATABASE_URL=sqlite:///./medical_counselling.db
HOST=0.0.0.0
PORT=8000
```

#### Start Backend Server

```bash
uvicorn main:app --reload
```

The backend will run at `http://localhost:8000`

### 3. Frontend Setup

**Open a NEW terminal** and navigate to the frontend directory:

```bash
cd frontend
npm install
```

#### Configure Environment

Create a `.env` file in the `frontend/` directory:

```bash
# Copy the example
cp .env.example .env
# Or on Windows:
copy .env.example .env
```

The default configuration should work as-is.

#### Start Frontend Development Server

```bash
npm run dev
```

The frontend will run at `http://localhost:3000` (or the port shown in the terminal)

## 📱 Usage

1. **Register** a new account with email and password
2. **Login** with your credentials
3. **Start chatting** with the medical counsellor
4. **View history** from the sidebar
5. **Create new conversations** with the "New Chat" button

## 🏗️ Project Structure

```
AI medical counselling system/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── database.py       # SQLAlchemy setup
│   │   │   └── security.py       # JWT & password hashing
│   │   ├── models/
│   │   │   └── __init__.py       # Database models
│   │   ├── routes/
│   │   │   ├── auth.py           # Authentication endpoints
│   │   │   └── chat.py           # Chat endpoints
│   │   ├── schemas/
│   │   │   └── __init__.py       # Pydantic models
│   │   └── services/
│   │       └── __init__.py       # OpenAI & emotion detection
│   ├── main.py                   # FastAPI application
│   ├── requirements.txt           # Python dependencies
│   └── .env.example              # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx       # Navigation sidebar
│   │   │   ├── ChatWindow.jsx    # Message display
│   │   │   ├── MessageBubble.jsx # Message styling
│   │   │   ├── InputBox.jsx      # Message input
│   │   │   ├── TopBar.jsx        # Header bar
│   │   │   └── ProtectedRoute.jsx # Auth wrapper
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login page
│   │   │   ├── Register.jsx      # Registration page
│   │   │   └── Chat.jsx          # Main chat page
│   │   ├── utils/
│   │   │   ├── api.js            # API service
│   │   │   └── AuthContext.jsx   # Auth state management
│   │   ├── styles/
│   │   │   └── index.css         # Tailwind styles
│   │   ├── App.jsx               # Router setup
│   │   └── main.jsx              # React entry point
│   ├── index.html                # HTML template
│   ├── package.json              # Dependencies
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind configuration
│   ├── postcss.config.js         # PostCSS configuration
│   └── .env.example              # Environment template
└── README.md                     # This file
```

## 🔐 API Endpoints

### Authentication

- `POST /api/register` - Create new account
- `POST /api/login` - Login to account
- `POST /api/verify-token` - Verify JWT token
- `GET /api/me` - Get current user info

### Chat

- `POST /api/chat` - Send message (creates conversation if needed)
- `GET /api/conversations` - List all conversations
- `GET /api/conversations/{id}` - Get specific conversation
- `DELETE /api/conversations/{id}` - Delete conversation

## 🎨 UI Components

### Modern Design System

- **Colors**: Blue gradients (#2563EB) with cyan accents
- **Typography**: Inter font family with clear hierarchy
- **Spacing**: Consistent padding and margins
- **Shadows**: Subtle shadows for depth
- **Transitions**: Smooth 200ms transitions
- **Responsive**: Mobile-first approach

### Key Features

- Chat bubbles with timestamps
- "AI is typing" indicator
- Loading states
- Error handling
- Responsive sidebar
- Beautiful gradient backgrounds

## 🤖 AI Counselling Features

The AI provides:

- ✅ Empathetic responses to health concerns
- ✅ General health information (NOT diagnosis)
- ✅ Possible contributing factors
- ✅ Guidance on when to see a doctor
- ✅ Wellness recommendations
- ✅ Safety disclaimers

### Emotion Detection

The system identifies:
- **Stress** - Keywords like "stress", "overwhelmed", "pressure"
- **Anxiety** - Keywords like "anxiety", "panic", "afraid"
- **Pain** - Keywords like "pain", "hurt", "ache"
- **Neutral** - Default emotional state

## 🔧 Troubleshooting

### Backend won't start

```bash
# Check if port 8000 is in use
# Try a different port:
uvicorn main:app --reload --port 8001
```

Update frontend `.env` if you change the port:
```
VITE_API_URL=http://localhost:8001/api
```

### Frontend won't connect to backend

1. Ensure backend is running at `http://localhost:8000`
2. Check CORS configuration in `backend/main.py`
3. Verify `.env` API URL is correct

### Database errors

Delete the corrupted database and restart:
```bash
# In backend directory
rm medical_counselling.db
```

### Python module not found errors

Ensure virtual environment is activated:

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

## 📦 Dependencies

### Backend
- FastAPI - Web framework
- Uvicorn - ASGI server
- SQLAlchemy - ORM
- Pydantic - Data validation
- JWT - Authentication
- bcrypt - Password hashing
- OpenAI - AI integration
- python-dotenv - Environment variables

### Frontend
- React 18 - UI library
- React Router - Navigation
- Axios - HTTP client
- Tailwind CSS - Styling
- Lucide React - Icons
- Vite - Build tool

## 🚢 Deployment

For production deployment:

1. **Backend**: Deploy to Heroku, Railway, or similar
2. **Frontend**: Deploy to Vercel, Netlify, or GitHub Pages
3. Update `.env` variables in production
4. Use HTTPS for secure connections
5. Set `SECRET_KEY` to a strong random string

## 📝 Environment Variables

### Backend (.env)
```
OPENAI_API_KEY=sk-...           # Your OpenAI key
SECRET_KEY=your-secret-32-chars # JWT secret
DATABASE_URL=sqlite:///./medical_counselling.db
HOST=0.0.0.0
PORT=8000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000/api
```

## 🎓 Key Technologies

| Technology | Purpose |
|-----------|---------|
| FastAPI | Modern async Python web framework |
| SQLAlchemy | Database ORM |
| SQLite | Lightweight database |
| OpenAI API | AI response generation |
| React | UI library |
| Tailwind CSS | Utility-first CSS |
| JWT | Token-based auth |
| Bcrypt | Password hashing |

## 📄 License

MIT License - Feel free to use this project for learning and development.

## ❓ Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Ensure environment variables are set correctly
4. Check that both backend and frontend are running

## 🎯 Next Steps

- Add email verification
- Implement conversation sharing
- Add file/image upload support
- Create mobile app version
- Add analytics dashboard
- Implement payment system
- Add multi-language support

---

**Built with ❤️ for healthcare professionals and patients**
