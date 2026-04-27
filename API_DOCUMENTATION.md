# API Documentation

## Base URL

```
http://localhost:8000/api
```

## Authentication

All endpoints except `/register` and `/login` require authentication via JWT token in the `Authorization` header:

```
Authorization: Bearer <your_token>
```

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "full_name": "John Doe",
  "password": "secure_password_123"
}
```

**Response:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "is_active": true,
    "created_at": "2024-01-16T10:00:00"
  }
}
```

**Error Responses:**
- `400 Bad Request` - Email already registered
- `422 Unprocessable Entity` - Invalid input data

---

### Login User

Authenticate user and receive access token.

**Endpoint:** `POST /login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "secure_password_123"
}
```

**Response:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "is_active": true,
    "created_at": "2024-01-16T10:00:00"
  }
}
```

**Error Responses:**
- `401 Unauthorized` - Invalid email or password
- `403 Forbidden` - User account is inactive

---

### Verify Token

Check if a JWT token is valid.

**Endpoint:** `POST /verify-token`

**Query Parameters:**
- `token` (required) - JWT token to verify

**Response:** `200 OK`
```json
{
  "valid": true,
  "email": "user@example.com"
}
```

**Error Response:**
- `401 Unauthorized` - Invalid or expired token

---

### Get Current User

Get information about the authenticated user.

**Endpoint:** `GET /me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  "is_active": true,
  "created_at": "2024-01-16T10:00:00"
}
```

**Error Response:**
- `401 Unauthorized` - Not authenticated

---

## Chat Endpoints

### Send Message

Send a message and get AI counselling response.

**Endpoint:** `POST /chat`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "conversation_id": 1,
  "message": "I've been feeling very stressed lately"
}
```

**Note:** If `conversation_id` is `null` or omitted, a new conversation will be created.

**Response:** `200 OK`
```json
{
  "conversation_id": 1,
  "user_message": {
    "id": 1,
    "role": "user",
    "content": "I've been feeling very stressed lately",
    "emotion_type": "stress",
    "created_at": "2024-01-16T10:00:00"
  },
  "ai_response": {
    "id": 2,
    "role": "assistant",
    "content": "I'm sorry to hear you're feeling stressed. Stress is a common response... [full response]",
    "emotion_type": "neutral",
    "created_at": "2024-01-16T10:00:05"
  }
}
```

**AI Response Format:**
Every AI response includes:
- Empathetic acknowledgment
- General health information
- Possible contributing factors
- When to see a doctor
- Wellness recommendations
- Medical disclaimer

**Emotion Detection:**
The system identifies emotions in user messages:
- `"stress"` - Keywords like "stress", "overwhelmed", "pressure"
- `"anxiety"` - Keywords like "anxiety", "panic", "afraid"
- `"pain"` - Keywords like "pain", "hurt", "ache"
- `"neutral"` - Default state

**Error Responses:**
- `401 Unauthorized` - Not authenticated
- `422 Unprocessable Entity` - Invalid request body

---

### Get All Conversations

Retrieve all conversations for the authenticated user.

**Endpoint:** `GET /conversations`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "I've been feeling very stressed lately",
    "created_at": "2024-01-16T10:00:00",
    "updated_at": "2024-01-16T10:15:00"
  },
  {
    "id": 2,
    "title": "What can I do about chronic pain?",
    "created_at": "2024-01-15T14:30:00",
    "updated_at": "2024-01-15T15:00:00"
  }
]
```

**Sorting:** Results are sorted by `updated_at` in descending order (most recent first).

**Error Response:**
- `401 Unauthorized` - Not authenticated

---

### Get Specific Conversation

Retrieve a single conversation with all its messages.

**Endpoint:** `GET /conversations/{conversation_id}`

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
- `conversation_id` (required) - ID of the conversation

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "I've been feeling very stressed lately",
  "created_at": "2024-01-16T10:00:00",
  "updated_at": "2024-01-16T10:15:00",
  "messages": [
    {
      "id": 1,
      "role": "user",
      "content": "I've been feeling very stressed lately",
      "emotion_type": "stress",
      "created_at": "2024-01-16T10:00:00"
    },
    {
      "id": 2,
      "role": "assistant",
      "content": "I'm sorry to hear you're feeling stressed... [response]",
      "emotion_type": "neutral",
      "created_at": "2024-01-16T10:00:05"
    }
  ]
}
```

**Error Responses:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Conversation not found

---

### Delete Conversation

Delete a conversation and all its messages.

**Endpoint:** `DELETE /conversations/{conversation_id}`

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
- `conversation_id` (required) - ID of the conversation to delete

**Response:** `200 OK`
```json
{
  "message": "Conversation deleted successfully"
}
```

**Error Responses:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Conversation not found

---

## Health Check Endpoints

### Health Status

Check if the API is running.

**Endpoint:** `GET /health`

**Response:** `200 OK`
```json
{
  "status": "healthy"
}
```

---

## Data Models

### User
```json
{
  "id": "integer",
  "email": "string",
  "full_name": "string",
  "is_active": "boolean",
  "created_at": "ISO 8601 datetime"
}
```

### Conversation
```json
{
  "id": "integer",
  "title": "string",
  "created_at": "ISO 8601 datetime",
  "updated_at": "ISO 8601 datetime",
  "messages": ["Message object"]
}
```

### Message
```json
{
  "id": "integer",
  "role": "user|assistant",
  "content": "string",
  "emotion_type": "stress|anxiety|pain|neutral|null",
  "created_at": "ISO 8601 datetime"
}
```

---

## Error Responses

### Common Error Codes

**400 Bad Request**
```json
{
  "detail": "Error description"
}
```

**401 Unauthorized**
```json
{
  "detail": "Not authenticated"
}
```

**403 Forbidden**
```json
{
  "detail": "User account is inactive"
}
```

**404 Not Found**
```json
{
  "detail": "Conversation not found"
}
```

**422 Unprocessable Entity**
```json
{
  "detail": [
    {
      "loc": ["field_name"],
      "msg": "error message",
      "type": "value_error"
    }
  ]
}
```

---

## Rate Limiting

Currently no rate limiting is enabled. For production, implement:
- Rate limiting per IP
- Rate limiting per user
- API key-based throttling

---

## CORS Policy

Frontend requests from these origins are allowed:
- `http://localhost:3000`
- `http://localhost:5173` (Vite dev server)

For production, update the CORS configuration in `main.py`.

---

## Example Usage

### JavaScript/Axios

```javascript
// Login
const response = await axios.post('http://localhost:8000/api/login', {
  email: 'user@example.com',
  password: 'password123'
});

const token = response.data.access_token;

// Send message
const chatResponse = await axios.post(
  'http://localhost:8000/api/chat',
  {
    conversation_id: 1,
    message: 'I have chest pain'
  },
  {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }
);

console.log(chatResponse.data.ai_response.content);
```

### Python/Requests

```python
import requests

# Login
response = requests.post(
    'http://localhost:8000/api/login',
    json={
        'email': 'user@example.com',
        'password': 'password123'
    }
)

token = response.json()['access_token']

# Send message
chat_response = requests.post(
    'http://localhost:8000/api/chat',
    json={
        'conversation_id': 1,
        'message': 'I have chest pain'
    },
    headers={
        'Authorization': f'Bearer {token}'
    }
)

print(chat_response.json()['ai_response']['content'])
```

### cURL

```bash
# Login
TOKEN=$(curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}' \
  | jq -r '.access_token')

# Send message
curl -X POST http://localhost:8000/api/chat \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"conversation_id":1,"message":"I have chest pain"}'
```

---

**API Version:** 1.0.0  
**Last Updated:** January 2024
