# 🖥️ Single Port Server Configuration - Port 3000

## ✅ Unified Server Setup
- **Single Port**: `3000` (ALL APIs use this port)
- **Base URL**: `http://localhost:3000/api`
- **No Multiple Ports**: Everything consolidated under one server

## 🔗 Complete API Structure on Port 3000

```
http://localhost:3000/
├── /api/
│   ├── /auth/                    ← Authentication on port 3000
│   │   ├── POST /login
│   │   ├── POST /register
│   │   └── GET /test
│   │
│   ├── /users/                   ← User management on port 3000
│   │   ├── GET /profile
│   │   └── PUT /profile
│   │
│   ├── /spaces/                  ← Study spaces on port 3000
│   │   ├── GET /
│   │   ├── POST /
│   │   └── POST /:id/join
│   │
│   ├── /resources/               ← File uploads on port 3000
│   │   ├── GET /
│   │   ├── POST /upload
│   │   └── GET /search
│   │
│   ├── /ai/                      ← AI features on port 3000
│   │   ├── POST /summarize
│   │   ├── POST /question
│   │   └── POST /flashcards
│   │
│   ├── /events/                  ← Events on port 3000
│   │   ├── GET /
│   │   ├── POST /
│   │   └── POST /:id/register
│   │
│   ├── /mentors/                 ← Mentorship on port 3000
│   │   ├── GET /
│   │   └── POST /request
│   │
│   └── /gamification/            ← Gamification on port 3000
│       ├── GET /leaderboard
│       ├── GET /progress
│       └── GET /badges
```

## 🚀 Single Port Benefits

✅ **One Server**: Only need to start one server process
✅ **One Port**: All traffic goes through port 3000
✅ **Shared Auth**: JWT tokens work across all endpoints
✅ **Simple Deployment**: No port conflicts or multiple services
✅ **Easy Testing**: Test all features from one server
✅ **Unified CORS**: Single CORS configuration for all APIs

## 🔧 Configuration Validation

Your `api.js` now includes:
- Port validation on startup
- Connection testing to port 3000
- Enhanced error messages showing port information
- Automatic server connectivity checks

## 📡 Server Status Check

The system automatically:
1. Validates port 3000 is accessible
2. Tests server connectivity on page load
3. Shows clear error messages if port 3000 is unavailable
4. Logs all API requests to port 3000 for debugging

## 🎯 Start Your Single Port Server

```bash
# Start the unified server on port 3000
start-server.bat
```

All your Student Portal features now run on **one unified port: 3000** 🎉
