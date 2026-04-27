# System Architecture

## Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Browser                           │
│            (React SPA on http://localhost:3000)             │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTPS/HTTP
                       │ JSON REST API
┌──────────────────────▼──────────────────────────────────────┐
│              FastAPI Backend Server                         │
│          (http://localhost:8000/api)                        │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Auth Routes  │  │ Chat Routes  │  │Server Config │      │
│  │ (JWT, Login) │  │(Messages)    │  │ (CORS,DB)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          Services Layer                              │   │
│  │  ┌─────────────────┐      ┌──────────────────┐      │   │
│  │  │ OpenAI Service  │──────│ Emotion Detector │      │   │
│  │  └─────────────────┘      └──────────────────┘      │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────┬───────────────────────────┬───────────────────┘
               │                           │
               │ API Call                  │ Read/Write
               │ (sk-...)                  │ SQL
               │                           │
    ┌──────────▼──────────┐      ┌────────▼────────────┐
    │   OpenAI API        │      │  SQLite Database    │
    │ (gpt-3.5-turbo)     │      │                     │
    │                     │      │ ┌─────────────┐     │
    │ • Generate responses│      │ │ Users       │     │
    │ • Process context   │      │ └─────────────┘     │
    │ • Medical knowledge │      │ ┌─────────────┐     │
    │                     │      │ │ Conversations│     │
    └─────────────────────┘      │ └─────────────┘     │
                                 │ ┌─────────────┐     │
                                 │ │ Messages    │     │
                                 │ └─────────────┘     │
                                 └─────────────────────┘
```

## Component Architecture

### Frontend (React)

```
App (Router)
├── Login Page
├── Register Page
└── Chat App
    ├── Sidebar
    │   ├── New Chat Button
    │   ├── Conversation List
    │   ├── User Profile
    │   └── Logout Button
    ├── TopBar
    │   ├── Conversation Title
    │   └── User Info
    ├── ChatWindow
    │   ├── MessageBubble (User)
    │   ├── MessageBubble (AI)
    │   └── Typing Indicator
    └── InputBox
        ├── Text Input
        └── Send Button
```

### Backend (FastAPI)

```
FastAPI Application
├── Middleware
│   └── CORS Configuration
├── Routes
│   ├── /api/register (POST)
│   ├── /api/login (POST)
│   ├── /api/verify-token (POST)
│   ├── /api/me (GET)
│   ├── /api/chat (POST)
│   ├── /api/conversations (GET)
│   ├── /api/conversations/{id} (GET)
│   └── /api/conversations/{id} (DELETE)
├── Models
│   ├── User
│   ├── Conversation
│   └── Message
├── Schemas (Pydantic)
│   ├── UserRegister
│   ├── UserLogin
│   ├── ChatRequest
│   └── ChatResponse
├── Services
│   ├── MedicalCounsellor (OpenAI)
│   ├── EmotionDetector
│   └── ConversationService
└── Core
    ├── database.py (SQLAlchemy)
    ├── security.py (JWT, bcrypt)
    └── config.py (Settings)
```

## Data Flow

### User Registration Flow

```
1. User enters email, name, password
   ↓
2. Frontend validates input
   ↓
3. POST /api/register with credentials
   ↓
4. Backend hashes password with bcrypt
   ↓
5. Backend creates User record in database
   ↓
6. Backend generates JWT token
   ↓
7. Token returned to frontend
   ↓
8. Token stored in localStorage
   ↓
9. User redirected to chat page
```

### Chat/Message Flow

```
1. User types message
   ↓
2. User clicks Send (or presses Enter)
   ↓
3. EmotionDetector analyzes message for emotion
   ↓
4. User message saved to database
   ↓
5. Conversation history retrieved from database
   ↓
6. MedicalCounsellor calls OpenAI API with:
   - System prompt (medical counsellor instructions)
   - Conversation history (for context)
   - User's new message
   ↓
7. OpenAI returns AI response
   ↓
8. EmotionDetector analyzes AI response
   ↓
9. AI message saved to database
   ↓
10. Both messages displayed in chat UI
   ↓
11. Conversation updated in sidebar
```

### Authentication Flow

```
1. User makes request to protected endpoint
   ↓
2. Request includes Authorization header with JWT
   ↓
3. Backend's get_current_user() dependency:
   - Extracts token from header
   - Decodes token using JWT
   - Looks up user in database
   - Returns User object or raises 401 error
   ↓
4. If valid, endpoint executes
   ↓
5. If invalid/expired, 401 Unauthorized returned
   ↓
6. Frontend redirects to login page
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email VARCHAR UNIQUE,
    full_name VARCHAR,
    hashed_password VARCHAR,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT NOW()
);
```

### Conversations Table
```sql
CREATE TABLE conversations (
    id INTEGER PRIMARY KEY,
    user_id INTEGER FOREIGN KEY,
    title VARCHAR,
    created_at DATETIME DEFAULT NOW(),
    updated_at DATETIME DEFAULT NOW()
);
```

### Messages Table
```sql
CREATE TABLE messages (
    id INTEGER PRIMARY KEY,
    conversation_id INTEGER FOREIGN KEY,
    role VARCHAR ('user' or 'assistant'),
    content TEXT,
    emotion_score FLOAT,
    emotion_type VARCHAR ('stress', 'anxiety', 'pain', 'neutral'),
    created_at DATETIME DEFAULT NOW()
);
```

## API Authentication

### JWT Token Structure

```
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "sub": "user@example.com",
  "user_id": 1,
  "exp": 1705329600
}

Signature: HMACSHA256(header.payload, SECRET_KEY)
```

### Token Refresh

Current implementation: 24-hour expiration
- User must re-login after token expires
- Future: Implement refresh token mechanism

## Security Considerations

### Implemented
✅ Password hashing with bcrypt (rounds=12)
✅ JWT token-based authentication
✅ CORS policy (localhost only)
✅ Environment variables for secrets
✅ Database-level foreign keys
✅ Input validation with Pydantic

### Future Improvements
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Refresh token mechanism
- [ ] Rate limiting
- [ ] HTTPS enforcement
- [ ] API key management
- [ ] Audit logging
- [ ] Database encryption

## Performance Considerations

### Optimizations
- SQLite is lightweight for development
- FastAPI handles async operations
- React SPA minimizes page reloads
- Vite provides fast development build
- Tailwind CSS is compiled to minimal CSS

### Scaling Considerations
For production:
- Migrate SQLite to PostgreSQL
- Add Redis caching for conversations
- Implement CDN for frontend assets
- Add database connection pooling
- Implement API rate limiting
- Add monitoring and logging

## Technology Rationale

### Why FastAPI?
- Modern async Python web framework
- Built-in OpenAPI documentation
- Type-safe with Pydantic validation
- Easy to understand and extend
- Great for rapid development

### Why React + Tailwind?
- React: Reusable component architecture
- Tailwind: Utility-first CSS for rapid styling
- Vite: Lightning-fast development experience
- Modern tooling and great community

### Why SQLite?
- Zero-configuration database
- Perfect for development and small apps
- Easy to deploy (single file)
- Easy to backup and migrate data
- No separate server needed

### Why OpenAI API?
- State-of-the-art language models
- Reliable and scalable infrastructure
- No local model requirements
- Pay-as-you-go pricing
- Regular model updates

## Deployment Architecture

### Development
```
Developer Machine
├── Backend (localhost:8000)
├── Frontend (localhost:3000)
└── SQLite Database (local file)
```

### Production
```
┌─────────────────────────────────────┐
│  Frontend (Vercel/Netlify)          │
│  ├── React SPA (built)              │
│  ├── CDN distributed                │
│  └── HTTPS enabled                  │
│                                      │
└──────────────┬──────────────────────┘
               │ API calls
┌──────────────▼──────────────────────┐
│  Backend (Railway/Heroku)           │
│  ├── FastAPI server                 │
│  ├── Docker container               │
│  └── Environment variables          │
│                                      │
└──────────────┬──────────────────────┘
               │ SQL queries
┌──────────────▼──────────────────────┐
│  Database (Cloud PostgreSQL)        │
│  ├── AWS RDS / Azure Database       │
│  ├── Regular backups                │
│  └── SSL/TLS encrypted              │
└─────────────────────────────────────┘
```

## Error Handling Flow

```
User Action
    ↓
API Request
    ↓
Backend Validation
    ├─ Valid? → Process request
    └─ Invalid? → Return 422 error
    ↓
Authentication Check
    ├─ Authenticated? → Continue
    └─ Not? → Return 401 error
    ↓
Business Logic
    ├─ Success? → Return 200 + data
    └─ Error? → Return appropriate error
    ↓
Frontend Error Handler
    ├─ 401? → Redirect to login
    ├─ 4xx? → Show error message
    ├─ 5xx? → Show retry option
    └─ Success? → Display response
```

## Monitoring & Logging

### Logging Points
- Authentication attempts
- Database queries (in debug mode)
- API requests/responses
- Error logs
- OpenAI API calls

### Future Enhancements
- Structured JSON logging
- Sentry for error tracking
- Mixpanel for analytics
- APM tool integration (DataDog, New Relic)

## Backup & Disaster Recovery

### Current Setup
- SQLite database (portable single file)
- Easy to backup with file copy
- Version control for code

### Production Recommendations
- Daily automated database backups
- Multi-region replication
- Point-in-time recovery
- Regular disaster recovery drills
