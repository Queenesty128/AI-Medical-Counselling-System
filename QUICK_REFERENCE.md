# ⚡ QUICK REFERENCE CARD

## 🚀 One-Minute Setup

```bash
# 1. Run setup
setup.bat                    # Windows
bash setup.sh               # macOS/Linux

# 2. Add OpenAI key to backend/.env
# 3. Start servers (two terminals)
start_backend.bat           # Windows | bash start_backend.sh
start_frontend.bat          # Windows | bash start_frontend.sh

# 4. Open browser
http://localhost:3000
```

---

## 📂 Important Files

| File | Purpose | Edit? |
|------|---------|-------|
| `backend/.env` | OpenAI API key | ✅ YES |
| `backend/main.py` | Backend server | 🟢 Later |
| `backend/app/services/__init__.py` | AI personality | 🟢 Later |
| `frontend/tailwind.config.js` | Colors/design | 🟢 Later |
| `frontend/src/App.jsx` | Routes | 🟢 Later |

---

## 🔑 Environment Variables

### Backend (`backend/.env`)
```
OPENAI_API_KEY=sk-...                    # REQUIRED!
SECRET_KEY=minimum-32-character-string
DATABASE_URL=sqlite:///./medical_counselling.db
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:8000/api
```

---

## 🛠 Common Commands

### Backend
```bash
cd backend
python -m venv venv                # Create env (if needed)
venv\Scripts\activate              # Windows
source venv/bin/activate           # macOS/Linux
pip install -r requirements.txt    # Install deps (if needed)
uvicorn main:app --reload         # Start server
```

### Frontend
```bash
cd frontend
npm install                        # Install deps (if needed)
npm run dev                        # Start dev server
npm run build                      # Production build
```

---

## 🧪 Testing

```bash
# Backend health check
curl http://localhost:8000/health

# API docs
http://localhost:8000/docs         # Swagger UI

# Frontend
http://localhost:3000              # Open in browser
```

---

## 📁 Project Structure

```
backend/
├── main.py ..................... FastAPI app
├── requirements.txt ............ Dependencies
├── .env ........................ Config (CREATE THIS!)
└── app/
    ├── core/database.py ........ Database
    ├── core/security.py ........ JWT/bcrypt
    ├── models/__init__.py ....... Database models
    ├── routes/auth.py ........... Login/Register
    ├── routes/chat.py ........... Chat endpoints
    ├── schemas/__init__.py ....... Data validation
    └── services/__init__.py ...... OpenAI/Emotion

frontend/
├── index.html ................. Entry HTML
├── package.json ............... Dependencies
├── tailwind.config.js ......... Colors/design
└── src/
    ├── App.jsx ................. Router
    ├── pages/
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   └── Chat.jsx
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── ChatWindow.jsx
    │   ├── MessageBubble.jsx
    │   ├── InputBox.jsx
    │   ├── TopBar.jsx
    │   └── ProtectedRoute.jsx
    └── utils/
        ├── api.js
        └── AuthContext.jsx
```

---

## 📚 Documentation

| File | Purpose | Read When |
|------|---------|-----------|
| `START_HERE.md` | Overview | First |
| `QUICKSTART.md` | Fast setup | Before setup |
| `README.md` | Full guide | Need details |
| `API_DOCUMENTATION.md` | API reference | Working with API |
| `ARCHITECTURE.md` | How it works | Learning code |
| `VERIFICATION.md` | Testing | After setup |

---

## 🔴 Troubleshooting

| Issue | Solution |
|-------|----------|
| Backend won't start | `pip install -r requirements.txt` |
| Frontend won't start | `rm -rf node_modules && npm install` |
| Port 8000 in use | `uvicorn main:app --reload --port 8001` |
| API key error | Check `backend/.env`, key starts with `sk-` |
| Can't connect | Verify both servers running on localhost |
| Database error | Delete `backend/medical_counselling.db`, restart |

---

## 🎨 Customization Shortcuts

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
    primary: '#YOUR_COLOR',
}
```

### Change AI Personality
Edit `backend/app/services/__init__.py`:
```python
SYSTEM_PROMPT = """Your custom prompt here..."""
```

### Change Button Text
Search and replace in `frontend/src/` files

### Add New Page
Create `frontend/src/pages/YourPage.jsx` and import in `App.jsx`

---

## 🌐 API Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/register` | Create account |
| POST | `/login` | Login |
| POST | `/chat` | Send message |
| GET | `/conversations` | List chats |
| GET | `/conversations/{id}` | Get chat |
| DELETE | `/conversations/{id}` | Delete chat |
| GET | `/me` | Get user info |

---

## 🔒 Security Checklist

- [ ] Changed `SECRET_KEY` to random 32+ chars
- [ ] Added OPENAI_API_KEY
- [ ] Not committing `.env` to git
- [ ] Using HTTPS for production
- [ ] Environment variables for secrets
- [ ] Database backups configured
- [ ] CORS restricted (production)

---

## 📊 Performance Tips

1. **Frontend**: CSS is auto-optimized by Tailwind
2. **Backend**: SQLite fine for 100K+ messages
3. **Database**: Add indexes if querying slowly
4. **API**: Add rate limiting for production
5. **Images**: Compress before deploying

---

## 🚀 Deployment Checklist

- [ ] Changed SECRET_KEY
- [ ] Configured database (PostgreSQL for production)
- [ ] Set HTTPS
- [ ] Environment variables set
- [ ] Database backups automated
- [ ] Error logging configured
- [ ] Rate limiting enabled
- [ ] CORS properly configured

---

## 📱 URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | User application |
| Backend | http://localhost:8000 | API server |
| API Docs | http://localhost:8000/docs | Test endpoints |
| Health | http://localhost:8000/health | Check if running |

---

## 🆘 Emergency Commands

```bash
# Reset everything
cd backend && rm -rf venv && python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate
pip install -r requirements.txt

# Reset database
rm backend/medical_counselling.db

# Fresh frontend
cd frontend && rm -rf node_modules && npm install

# Kill stuck process
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # macOS/Linux
```

---

## 💡 Best Practices

✅ Always activate venv before running backend
✅ Check API docs to understand endpoints
✅ Use .env for all secrets
✅ Test locally before deploying
✅ Keep dependencies updated
✅ Backup database regularly
✅ Monitor logs in production
✅ Use HTTPS in production

---

## 🎯 Development Workflow

```
1. Start backend:   cd backend && start_backend.bat
2. Start frontend:  cd frontend && start_frontend.bat
3. Open browser:    http://localhost:3000
4. Make changes:    They auto-reload!
5. Test features:   Use the app
6. Check console:   F12 for errors
7. Commit code:     When happy
8. Deploy:          Push to cloud
```

---

## 🔗 Useful Links

- **OpenAI**: https://platform.openai.com
- **FastAPI Docs**: https://fastapi.tiangolo.com
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Python Docs**: https://docs.python.org
- **Node.js Docs**: https://nodejs.org/docs

---

## ⏱️ Time Estimates

| Task | Time |
|------|------|
| Setup | 5 min |
| First chat | +2 min |
| Understand code | 30 min |
| Customize colors | 5 min |
| Change AI personality | 10 min |
| Deploy to cloud | 30 min |

---

## 📞 When You're Stuck

1. Check `QUICKSTART.md` (problems section)
2. Check `README.md` (troubleshooting section)
3. Check browser console (F12)
4. Check terminal output
5. Check API docs (http://localhost:8000/docs)
6. Check README.md → Troubleshooting

---

**Last Updated:** January 2024
**Status:** ✅ Ready to Use!
