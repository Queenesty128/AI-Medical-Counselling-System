# 🚀 QUICK START GUIDE

## ⏱️ Setup Time: 5-10 minutes

### Step 1: Get Your OpenAI API Key
1. Go to https://platform.openai.com/account/api-keys
2. Create a new API key
3. Copy the key (you'll need it in Step 3)

### Step 2: Run Setup Script

**Windows Users:**
```bash
setup.bat
```

**macOS/Linux Users:**
```bash
bash setup.sh
```

This will:
✅ Create Python virtual environment
✅ Install all Python dependencies
✅ Install all Node.js dependencies
✅ Create .env files from templates

### Step 3: Configure API Key

**Windows:**
- Open `backend\.env` in a text editor
- Find: `OPENAI_API_KEY=sk-your-openai-api-key-here`
- Replace with your actual API key

**macOS/Linux:**
```bash
nano backend/.env
```
Replace the OpenAI API key and save (Ctrl+X, Y, Enter)

### Step 4: Start the Application

**Open TWO separate terminals:**

**Terminal 1 - Backend:**
```bash
start_backend.bat          # Windows
# or
bash start_backend.sh      # macOS/Linux
```

You should see:
```
Uvicorn running on http://127.0.0.1:8000
```

**Terminal 2 - Frontend:**
```bash
start_frontend.bat         # Windows
# or
bash start_frontend.sh     # macOS/Linux
```

You should see:
```
Local:   http://localhost:3000
```

### Step 5: Use the App

1. **Browser opens automatically** to http://localhost:3000
2. Click **"Sign up"** to create an account
3. Enter email, name, and password
4. **Start chatting** with the AI medical counsellor!

---

## 🎯 What You Get

### Features
- 💬 ChatGPT-like modern interface
- 📱 Works on mobile and desktop
- 💾 Chat history saved forever
- 🤖 AI-powered medical counselling
- 🔒 Secure login system
- ⚡ Fast & responsive

### Technology
- Python FastAPI backend
- React + Tailwind frontend
- SQLite database
- OpenAI API integration
- JWT authentication

---

## ❓ Need Help?

### Backend won't start?
```bash
cd backend
python -m venv venv           # Recreate environment
venv\Scripts\activate         # Windows or: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend won't start?
```bash
cd frontend
rm -rf node_modules           # DELETE node_modules folder
npm install
npm run dev
```

### Can't connect?
1. Check backend is running on port 8000
2. Check frontend is running on port 3000
3. Check .env files are configured
4. Restart both servers

### API key error?
1. Verify your OpenAI API key is valid
2. Check it's in `backend/.env` correctly
3. Restart the backend server
4. Make sure key starts with `sk-`

---

## 📂 Project Structure

```
AI medical counselling system/
├── backend/              # FastAPI server
│   ├── main.py          # Start here
│   ├── requirements.txt
│   └── .env             # YOUR API KEY GOES HERE
├── frontend/            # React app
│   ├── package.json
│   └── src/
├── setup.bat/.sh        # Run this first!
├── start_backend.bat/.sh
├── start_frontend.bat/.sh
└── README.md           # Full documentation
```

---

## ✨ Example Usage

1. **Register**: Create account with email & password
2. **Login**: Sign in with your credentials
3. **Chat**: Type a health concern like:
   - "I have a headache"
   - "I'm feeling very anxious"
   - "My back hurts"
4. **Get Response**: AI provides empathetic guidance
5. **Save History**: All chats saved in sidebar
6. **New Chat**: Click "New Chat" to start fresh conversation

---

## 🔒 Security

- Passwords are hashed with bcrypt
- API uses JWT tokens
- Your conversations are private
- No data sent to external servers except OpenAI

---

## 📚 Full Documentation

- **API Docs**: See `API_DOCUMENTATION.md`
- **README**: See `README.md` for detailed info
- **Troubleshooting**: See `README.md` → Troubleshooting section

---

## 🎉 You're All Set!

Your AI Medical Counselling application is ready to use.

**Next steps:**
1. Type your first message
2. Explore the conversation history
3. Create multiple conversations
4. Try different health concerns

**Enjoy!** 💙

---

*For deployment to production, see README.md → Deployment section*
