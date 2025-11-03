# UniHelp API Examples - Complete Reference

## Base URL
\`\`\`
http://localhost:3000/api
\`\`\`

---

## Authentication Endpoints

### 1. Register New User
**Endpoint:** `POST /auth/register`

**Request:**
\`\`\`javascript
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nom: 'John Doe',
    email: 'john@university.edu',
    password: 'securePassword123'
  })
});
\`\`\`

**Response (Success):**
\`\`\`json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "abc123",
    "nom": "John Doe",
    "email": "john@university.edu",
    "role": "etudiant"
  }
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "message": "Email already registered"
}
\`\`\`

---

### 2. Login
**Endpoint:** `POST /auth/login`

**Request:**
\`\`\`javascript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'alice@university.edu',
    password: 'student123'
  })
});
\`\`\`

**Response (Without 2FA):**
\`\`\`json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "student1",
    "nom": "Alice Johnson",
    "email": "alice@university.edu",
    "role": "etudiant"
  }
}
\`\`\`

**Response (With 2FA Required):**
\`\`\`json
{
  "twoFARequired": true,
  "twoFAToken": "base64token",
  "message": "2FA code sent"
}
\`\`\`

---

### 3. Verify 2FA Code
**Endpoint:** `POST /auth/verify-2fa`

**Request:**
\`\`\`javascript
const response = await fetch('/api/auth/verify-2fa', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    twoFAToken: "base64token",
    code: "123456"
  })
});
\`\`\`

**Response:**
\`\`\`json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "student1",
    "nom": "Alice Johnson",
    "email": "alice@university.edu",
    "role": "etudiant"
  }
}
\`\`\`

---

## Announcements Endpoints

### 1. Get All Announcements
**Endpoint:** `GET /announcements`

**Request:**
\`\`\`javascript
const response = await fetch('/api/announcements');
const announcements = await response.json();
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": "ann1",
    "user_id": "student1",
    "titre": "Physics Tutoring Available",
    "description": "I am offering physics tutoring...",
    "type": "offre",
    "category": "Tutoring",
    "date_pub": "2024-01-15T10:30:00Z",
    "status": "active",
    "user": {
      "id": "student1",
      "nom": "Alice Johnson",
      "email": "alice@university.edu",
      "role": "etudiant"
    }
  }
]
\`\`\`

---

### 2. Create Announcement
**Endpoint:** `POST /announcements/create`

**Request:**
\`\`\`javascript
const response = await fetch('/api/announcements/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    user_id: "student1",
    titre: "Laptop for Sale",
    description: "Selling my laptop, 2 years old, works great...",
    type: "offre",
    category: "Equipment"
  })
});
\`\`\`

**Response:**
\`\`\`json
{
  "id": "ann123",
  "user_id": "student1",
  "titre": "Laptop for Sale",
  "description": "Selling my laptop...",
  "type": "offre",
  "category": "Equipment",
  "date_pub": "2024-01-20T15:45:00Z",
  "status": "active"
}
\`\`\`

---

### 3. Get User's Announcements
**Endpoint:** `GET /announcements/my-announcements`

**Request:**
\`\`\`javascript
const token = localStorage.getItem('authToken');
const response = await fetch('/api/announcements/my-announcements', {
  headers: { 'Authorization': `Bearer ${token}` }
});
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": "ann1",
    "titre": "Physics Tutoring Available",
    "type": "offre",
    "category": "Tutoring",
    "status": "active"
  }
]
\`\`\`

---

### 4. Delete Announcement
**Endpoint:** `DELETE /announcements/[id]/delete`

**Request:**
\`\`\`javascript
const response = await fetch('/api/announcements/ann1/delete', {
  method: 'DELETE',
  headers: { 'Authorization': `Bearer ${token}` }
});
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Announcement deleted successfully"
}
\`\`\`

---

## Messages Endpoints

### 1. Get User Messages
**Endpoint:** `GET /messages`

**Request:**
\`\`\`javascript
const response = await fetch('/api/messages', {
  headers: { 
    'x-user': JSON.stringify({ id: 'student1' })
  }
});
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": "msg1",
    "sender_id": "student2",
    "receiver_id": "student1",
    "contenu": "Hi, are you available for tutoring?",
    "date_envoi": "2024-01-20T14:30:00Z",
    "read": false
  },
  {
    "id": "msg2",
    "sender_id": "student1",
    "receiver_id": "student2",
    "contenu": "Yes, I'm available on weekends",
    "date_envoi": "2024-01-20T14:35:00Z",
    "read": true
  }
]
\`\`\`

---

### 2. Send Message
**Endpoint:** `POST /messages/send`

**Request:**
\`\`\`javascript
const response = await fetch('/api/messages/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sender_id: "student1",
    receiver_id: "student2",
    contenu: "Hi, I'm interested in your offer!"
  })
});
\`\`\`

**Response:**
\`\`\`json
{
  "id": "msg3",
  "sender_id": "student1",
  "receiver_id": "student2",
  "contenu": "Hi, I'm interested in your offer!",
  "date_envoi": "2024-01-20T15:00:00Z",
  "read": false
}
\`\`\`

---

## Users Endpoints

### 1. Get All Users
**Endpoint:** `GET /users`

**Request:**
\`\`\`javascript
const response = await fetch('/api/users');
const users = await response.json();
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": "student1",
    "nom": "Alice Johnson",
    "email": "alice@university.edu",
    "role": "etudiant",
    "date_inscription": "2024-01-10T08:00:00Z"
  },
  {
    "id": "student2",
    "nom": "Bob Smith",
    "email": "bob@university.edu",
    "role": "etudiant",
    "date_inscription": "2024-01-12T09:00:00Z"
  }
]
\`\`\`

---

## Error Responses

### 400 Bad Request
\`\`\`json
{
  "message": "All fields are required"
}
\`\`\`

### 401 Unauthorized
\`\`\`json
{
  "message": "Invalid email or password"
}
\`\`\`

### 404 Not Found
\`\`\`json
{
  "message": "User not found"
}
\`\`\`

### 409 Conflict
\`\`\`json
{
  "message": "Email already registered"
}
\`\`\`

### 500 Internal Server Error
\`\`\`json
{
  "message": "Registration failed"
}
\`\`\`

---

## Testing with cURL

### Test Register:
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Test User",
    "email": "test@university.edu",
    "password": "test123"
  }'
\`\`\`

### Test Login:
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@university.edu",
    "password": "student123"
  }'
\`\`\`

### Test Get Announcements:
\`\`\`bash
curl http://localhost:3000/api/announcements
\`\`\`

### Test Create Announcement:
\`\`\`bash
curl -X POST http://localhost:3000/api/announcements/create \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "student1",
    "titre": "Test Offer",
    "description": "This is a test announcement",
    "type": "offre",
    "category": "Other"
  }'
\`\`\`

---

## Frontend Usage Example

\`\`\`javascript
// Store token after login
const handleLogin = async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  localStorage.setItem('authToken', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  
  return data;
};

// Use token for authenticated requests
const fetchUserData = async () => {
  const token = localStorage.getItem('authToken');
  const response = await fetch('/api/announcements/my-announcements', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  return await response.json();
};
\`\`\`

---

## Rate Limiting

Currently no rate limiting. For production, add:
- Per-IP rate limits
- Per-user rate limits
- CORS configuration

---

## Security Notes

1. Always use HTTPS in production
2. Store JWT tokens securely (httpOnly cookies preferred)
3. Validate all inputs on backend
4. Use environment variables for secrets
5. Implement CSRF protection
6. Add request logging
7. Sanitize database queries (prevent SQL injection)
