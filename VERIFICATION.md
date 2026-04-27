# Post-Setup Verification Checklist

Use this checklist after running the setup scripts to verify everything is working correctly.

## ✅ Pre-Setup

- [ ] Python 3.8+ is installed (`python --version`)
- [ ] Node.js 16+ is installed (`node --version`)
- [ ] You have an OpenAI API key (from https://platform.openai.com)
- [ ] You're in the project directory

## ✅ Setup Execution

- [ ] Ran `setup.bat` (Windows) or `bash setup.sh` (macOS/Linux)
- [ ] Setup completed without errors
- [ ] Virtual environment created successfully
- [ ] All Python packages installed
- [ ] All Node packages installed
- [ ] `.env` files created in both backend and frontend

## ✅ Configuration

- [ ] Added OpenAI API key to `backend/.env`
  - Format: `OPENAI_API_KEY=sk-...`
  - Not a test/invalid key
- [ ] `backend/SECRET_KEY` has at least 32 characters
- [ ] `frontend/.env` has been created (default values are fine)
- [ ] No syntax errors in `.env` files

## ✅ Backend Verification

**Terminal 1: Start Backend**
```bash
cd backend
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
uvicorn main:app --reload
```

- [ ] Backend starts without errors
- [ ] See message: `Uvicorn running on http://127.0.0.1:8000`
- [ ] Database file created: `backend/medical_counselling.db`
- [ ] No red error messages in terminal

**Test Backend Health:**
```bash
# Open browser or another terminal
curl http://localhost:8000/health
# Should see: {"status": "healthy"}
```

- [ ] Health check returns HTTP 200
- [ ] Can view: http://localhost:8000/docs (FastAPI Swagger UI)
- [ ] Swagger UI loads without errors

## ✅ Frontend Verification

**Terminal 2: Start Frontend**
```bash
cd frontend
npm run dev
```

- [ ] Frontend starts without errors
- [ ] See message showing local URL (http://localhost:3000 or similar)
- [ ] No red error messages in terminal
- [ ] Browser opens automatically

**Browser Check:**
- [ ] Page loads at http://localhost:3000
- [ ] "Sign up" button is visible
- [ ] Page layout looks centered and styled
- [ ] No console errors (F12 → Console tab)

## ✅ End-to-End Testing

### Test 1: Create Account

1. [ ] Click "Sign up"
2. [ ] Enter name (e.g., "Test User")
3. [ ] Enter email (e.g., "test@example.com")
4. [ ] Enter password (e.g., "Test123456")
5. [ ] Click "Create account"
6. [ ] Redirected to chat page
7. [ ] User name appears in top right
8. [ ] No error messages

### Test 2: Chat with AI

1. [ ] Type a test message: "I have a headache"
2. [ ] Click send button (or press Enter)
3. [ ] Message appears on right (user message, blue)
4. [ ] "AI is typing…" indicator appears
5. [ ] AI response appears on left (white/gray)
6. [ ] Response includes:
   - [ ] Empathetic acknowledgment
   - [ ] General information
   - [ ] Possible factors
   - [ ] When to see doctor advice
   - [ ] Safety disclaimer

### Test 3: Conversation History

1. [ ] Send another message: "What should I do?"
2. [ ] AI responds again
3. [ ] Previous message still visible above
4. [ ] Messages are chronological
5. [ ] Check sidebar:
   - [ ] Conversation appears in list
   - [ ] Title shows first message text
   - [ ] Can see conversation updated time

### Test 4: Create New Chat

1. [ ] Click "New Chat" button in sidebar
2. [ ] Chat area becomes empty
3. [ ] Previous conversation still in sidebar
4. [ ] Send a new message
5. [ ] Creates new conversation in sidebar
6. [ ] Both conversations visible in sidebar

### Test 5: Switch Conversations

1. [ ] Click previous conversation in sidebar
2. [ ] Chat loads with old messages
3. [ ] Can see both user and AI messages
4. [ ] Click other conversation
5. [ ] Chat updates to show different messages
6. [ ] Previous conversation's messages are gone

### Test 6: Logout & Login

1. [ ] Click logout button (bottom of sidebar)
2. [ ] Redirected to login page
3. [ ] Sign in form shows
4. [ ] Enter email and password
5. [ ] Click "Sign in"
6. [ ] Back in chat app
7. [ ] Your conversations are still there!

## ⚠️ Common Issues & Solutions

### Backend won't start

**Error:** `ModuleNotFoundError: No module named 'fastapi'`
- [ ] Check virtual environment is activated
- [ ] Run: `pip install -r requirements.txt`

**Error:** `Address already in use`
- [ ] Port 8000 is in use
- [ ] Close other apps using port 8000
- [ ] Or run: `uvicorn main:app --reload --port 8001`

**Error:** `OPENAI_API_KEY not found`
- [ ] Check `backend/.env` exists
- [ ] Check OpenAI key is added
- [ ] Key should start with `sk-`

### Frontend won't start

**Error:** `npm command not found`
- [ ] Node.js not installed
- [ ] Install from https://nodejs.org

**Error:** `Cannot find module`
- [ ] Node modules not installed
- [ ] Run: `npm install`

**Error:** `Port 3000 already in use`
- [ ] Close other apps using port 3000
- [ ] Vite will suggest alternative port

### Can't connect frontend to backend

**Error:** `Cannot POST /api/register`
- [ ] Backend not running
- [ ] Check Terminal 1 shows "Uvicorn running"
- [ ] Check http://localhost:8000 loads

**Error:** `Network Error` or connection refused
- [ ] Check backend is running
- [ ] Check `.env` has correct API URL
- [ ] Check CORS is configured (see `backend/main.py`)

### AI responses give error

**Error:** `Invalid API key`
- [ ] Check OpenAI key in `backend/.env`
- [ ] Verify key starts with `sk-`
- [ ] Try a new key from https://platform.openai.com

**Error:** `Rate limit exceeded`
- [ ] You've hit OpenAI's rate limit
- [ ] Wait a few minutes
- [ ] Check billing on OpenAI platform

## 📊 Verification Summary

After completing all tests above, you should have:

✅ Backend running on http://localhost:8000
✅ Frontend running on http://localhost:3000
✅ Can create account
✅ Can login
✅ Can send messages
✅ Can receive AI responses
✅ Can view conversation history
✅ Can create multiple conversations
✅ Can switch between conversations
✅ Can logout and login

## 🎉 Success!

If all checks pass, your application is **fully functional** and ready to use!

## 📝 Next Steps

1. **Explore the UI** - Try different health questions
2. **Check the code** - Review the architecture (see `ARCHITECTURE.md`)
3. **Customize** - Modify colors, system prompt, or features
4. **Deploy** - See `README.md` → Deployment section
5. **Extend** - Add new features as needed

## 🆘 Still Having Issues?

1. Check the **Troubleshooting** section in `README.md`
2. Review the **Error Handling** in `ARCHITECTURE.md`
3. Check **API_DOCUMENTATION.md** for endpoint details
4. Look at browser console (F12) for error messages
5. Check terminal output for detailed error logs

---

**Last Updated:** January 2024
**Compatibility:** Windows, macOS, Linux
**Status:** Production Ready ✅
