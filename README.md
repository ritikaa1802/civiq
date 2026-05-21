# 🌆 Civic Sense — Full-Stack Edition

**Civic Sense** is a gamified civic engagement portal designed to encourage citizens to participate in community-driven initiatives. Earn XP, unlock badges, complete civic missions, and help build a better community through an interactive, reward-based system.

A production-ready **Node.js + Express** backend with **MySQL** database, built for real-world civic engagement and community empowerment.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Installation & Setup](#-installation--setup)
- [Project Structure](#-project-structure)
- [Core Features in Detail](#-core-features-in-detail)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Environment Configuration](#-environment-configuration)
- [Authentication & Security](#-authentication--security)
- [File Upload System](#-file-upload-system)
- [Gamification System](#-gamification-system)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Project Overview

Civic Sense is a platform that bridges the gap between citizens and civic responsibility through gamification. Users can:

- **Complete civic missions** (clean parks, plant trees, organize drives, etc.)
- **Participate in quizzes** about civic awareness and community responsibilities
- **Report community issues** with photo evidence for collective awareness
- **Earn XP and badges** to unlock achievements and recognition
- **Climb levels** through consistent civic engagement
- **View personal profiles** with stats, achievements, and contribution history

The platform leverages behavioral psychology principles of gamification—points, badges, levels, and leaderboards—to make civic engagement fun, rewarding, and sustainable.

---

## ✨ Key Features

### 🎮 Gamification Engine
- **Experience Points (XP)**: Earn XP by completing missions and answering quiz questions correctly
- **Level System**: Progress through levels as you accumulate XP
- **Badge System**: Unlock achievement badges tied to specific accomplishments
- **Real-time Progress**: Track progress and see immediate feedback for actions

### 🏗️ Civic Missions
- **8 Predefined Missions**:
  - Clean a Park (20 XP)
  - Plant a Tree (25 XP)
  - Recycle Drive (15 XP)
  - Digital Cleanup (10 XP)
  - Neighborhood Sweep (18 XP)
  - Compost Starter (22 XP)
  - Awareness Poster (14 XP)
  - Eco Challenge (30 XP)
- **Photo Proof System**: Upload evidence of mission completion for verification
- **Completion Tracking**: Track which missions you've completed and when
- **Dynamic Rewards**: XP values tied to mission difficulty

### 📚 Civic Awareness Quiz
- **Educational Content**: 3+ civic knowledge questions covering:
  - Environmental awareness (waste management, recycling)
  - Civic duties (voting age, legal responsibilities)
  - Public safety (pedestrian rules, community etiquette)
- **XP Rewards**: Earn 10 XP per correct answer
- **Answer Tracking**: View your quiz history and performance
- **Immediate Feedback**: Get real-time validation on answers

### 📢 Community Issue Reporting
- **Report Issues**: Document community problems with detailed descriptions
- **Photo Evidence**: Attach photos to substantiate reports
- **Public Visibility**: Share concerns with the community
- **Issue Tracking**: Maintain a history of all reported issues
- **Collaborative Awareness**: Help neighbors stay informed about local challenges

### 👤 User System
- **Secure Authentication**: Username/password registration and login
- **Session Management**: 7-day session persistence with secure cookies
- **User Profiles**: Display XP, level, badges, and contribution stats
- **Leaderboards**: (Database-ready) Compare performance with other users

### 📊 Data Persistence
- **MySQL Database**: Reliable, scalable data storage
- **Relational Schema**: Normalized tables for users, missions, quizzes, reports, and badges
- **File Storage**: Upload management with secure file paths
- **Transaction Support**: Ensure data integrity for critical operations

---

## 🛠️ Tech Stack

| Layer        | Technology                              | Version |
|--------------|----------------------------------------|---------|
| **Runtime**  | Node.js                                | ≥18     |
| **Backend**  | Express.js                             | ^4.19.2 |
| **Database** | MySQL                                  | 8+      |
| **Auth**     | bcryptjs (password hashing)            | ^2.4.3  |
| **Sessions** | express-session                        | ^1.18.0 |
| **Uploads**  | Multer (middleware for file handling)  | ^1.4.5  |
| **CORS**     | cors                                   | ^2.8.5  |
| **Env Vars** | dotenv                                 | ^16.4.5 |
| **Frontend** | Vanilla JavaScript + Tailwind CSS (CDN) | Latest |
| **Dev Tool** | nodemon (auto-restart on changes)      | ^3.1.0  |

---

## 🚀 Installation & Setup

### Prerequisites

Ensure you have the following installed on your system:
- **Node.js** ≥ 18 ([Download](https://nodejs.org/))
- **MySQL** 8+ ([Download](https://www.mysql.com/))
- **npm** (comes with Node.js)
- **Git** (optional, for cloning)

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd civic-sense
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages from `package.json`.

### Step 3: Set Up the Database

Start your MySQL server, then run the schema:

```bash
mysql -u root -p < schema.sql
```

When prompted, enter your MySQL root password. This will:
- Create the `civic_sense` database
- Create all required tables (users, missions, reports, quizzes, badges)
- Set up proper character encoding (UTF-8)

### Step 4: Create Environment File

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=civic_sense

# Session Management
SESSION_SECRET=your-super-secret-key-change-this-in-production

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Settings
CORS_ORIGIN=http://localhost:3000
```

**Important**: Replace `your_password` and `SESSION_SECRET` with actual values. Never commit `.env` to version control!

### Step 5: Start the Application

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The application will start at `http://localhost:3000`

---

## 📁 Project Structure

```
civic-sense/
│
├── 📄 package.json                 # Project metadata & dependencies
├── 📄 README.md                    # This file
├── 📄 schema.sql                   # MySQL database schema
├── 📄 .env.example                 # Environment variables template
│
├── 📂 public/                      # Frontend & static files
│   ├── 📄 index.html               # Main SPA entry point
│   └── 📂 uploads/                 # User-uploaded files
│       ├── 📂 missions/            # Mission proof images
│       └── 📂 reports/             # Report photos
│
└── 📂 server/                      # Backend application
    ├── 📄 index.js                 # Express server & middleware setup
    ├── 📄 db.js                    # MySQL connection pool
    ├── 📄 middleware.js            # Custom middleware (auth guards)
    │
    └── 📂 routes/                  # API endpoint handlers
        ├── 📄 auth.js              # Authentication (register, login, logout)
        ├── 📄 missions.js          # Mission management & completion
        ├── 📄 quiz.js              # Quiz questions & answers
        ├── 📄 reports.js           # Community issue reporting
        └── 📄 user.js              # User profile & stats
```

---

## 🎮 Core Features in Detail

### 1. **Authentication & User Management**

**Registration:**
- Username (2-80 characters, unique)
- Password (minimum 4 characters, bcrypt hashed)
- Email optional for future enhancements
- Auto-login on successful registration

**Login:**
- Secure credential validation
- Session-based authentication
- 7-day session persistence
- HttpOnly cookies for security

**User Profile:**
- XP and level tracking
- Badge collection
- Mission completion history
- Quiz performance stats

### 2. **Mission System**

**How it works:**
1. User views list of available missions
2. Each mission shows title, description, XP reward, and completion status
3. User completes mission in real-world (e.g., cleans a park)
4. User uploads photo proof of completion
5. Mission marked as complete; XP credited

**Mission Types:**
- **Environmental**: Plant a Tree, Clean a Park, Compost Starter
- **Community**: Recycle Drive, Neighborhood Sweep, Eco Challenge
- **Civic**: Awareness Poster, Digital Cleanup

**Proof System:**
- Photo upload (JPEG, PNG, WebP)
- Max file size: 5 MB
- Stored securely with user ID and timestamp
- Linked to mission completion record

### 3. **Quiz System**

**Quiz Features:**
- Multiple choice questions on civic topics
- Real-time answer validation
- XP reward only for correct answers
- Progress tracking in database
- Can retake quizzes multiple times

**Question Categories:**
- Environmental awareness
- Civic knowledge & duties
- Public safety & etiquette

### 4. **Community Reports**

**Report Submission:**
- User-written description of issue
- Optional photo attachment
- Timestamp and location context
- Public visibility for community awareness

**Report Data:**
- Title of issue
- Detailed description
- Photo evidence
- Creator information
- Timestamp

### 5. **Gamification Engine**

**XP System:**
- Earned through mission completion (10-30 XP)
- Earned through correct quiz answers (10 XP each)
- Tracked per user in database
- Used for leveling up

**Level System:**
- Start at Level 1
- Progress through levels as XP accumulates
- (Database ready for level thresholds)
- Unlock exclusive badges at certain levels

**Badge System:**
- Achievement-based unlocking
- Examples: "Park Cleaner", "Tree Hugger", "Civic Hero"
- Tracked in `user_badges` table
- Display on user profile

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint      | Description                      | Auth Required |
|--------|---------------|----------------------------------|---------------|
| POST   | /register     | Create new user account          | ❌ No         |
| POST   | /login        | Login with credentials           | ❌ No         |
| POST   | /logout       | End session                      | ✅ Yes        |

**Request/Response Examples:**

**Register:**
```json
POST /api/auth/register
{
  "username": "john_doe",
  "password": "securepass123"
}

Response:
{
  "id": 1,
  "username": "john_doe",
  "xp": 0,
  "level": 1,
  "badges": []
}
```

**Login:**
```json
POST /api/auth/login
{
  "username": "john_doe",
  "password": "securepass123"
}

Response:
{
  "id": 1,
  "username": "john_doe",
  "xp": 150,
  "level": 2,
  "badges": ["Park Cleaner"]
}
```

### Mission Routes (`/api/missions`)

| Method | Endpoint        | Description                          | Auth Required |
|--------|-----------------|--------------------------------------|---------------|
| GET    | /               | List all missions with status        | ✅ Yes        |
| POST   | /complete       | Mark mission complete with proof     | ✅ Yes        |

**Request/Response Examples:**

**List Missions:**
```json
GET /api/missions

Response:
[
  {
    "id": 1,
    "title": "Clean a Park",
    "xp": 20,
    "desc": "Pick up trash & sort recyclables in a park.",
    "icon": "https://...",
    "done": false
  },
  {
    "id": 2,
    "title": "Plant a Tree",
    "xp": 25,
    "desc": "Plant a native tree or help maintain a sapling.",
    "icon": "https://...",
    "done": true,
    "completedAt": "2024-05-10T14:23:00Z"
  }
]
```

**Complete Mission:**
```json
POST /api/missions/complete
{
  "missionId": 1
}
(with multipart form-data file upload)

Response:
{
  "success": true,
  "xpEarned": 20,
  "newXp": 170,
  "newLevel": 2
}
```

### Quiz Routes (`/api/quiz`)

| Method | Endpoint  | Description           | Auth Required |
|--------|-----------|----------------------|---------------|
| GET    | /         | Get all quiz questions| ✅ Yes        |
| POST   | /answer   | Submit quiz answer    | ✅ Yes        |

**Request/Response Examples:**

**Get Questions:**
```json
GET /api/quiz

Response:
[
  {
    "idx": 0,
    "q": "What color bin is for recyclable waste?",
    "options": ["Green", "Blue", "Red", "Yellow"],
    "xp": 10
  },
  {
    "idx": 1,
    "q": "Voting age in India is?",
    "options": ["16", "17", "18", "21"],
    "xp": 10
  }
]
```

**Submit Answer:**
```json
POST /api/quiz/answer
{
  "questionIdx": 0,
  "selectedOption": 1
}

Response:
{
  "correct": true,
  "xpEarned": 10,
  "newXp": 180,
  "newLevel": 2,
  "newBadges": []
}
```

### Reports Routes (`/api/reports`)

| Method | Endpoint  | Description              | Auth Required |
|--------|-----------|--------------------------|---------------|
| GET    | /         | List all community reports| ✅ Yes        |
| POST   | /         | Submit new issue report  | ✅ Yes        |

**Request/Response Examples:**

**Get Reports:**
```json
GET /api/reports

Response:
[
  {
    "id": 1,
    "userId": 5,
    "username": "jane_smith",
    "title": "Pothole on Main Street",
    "description": "Large pothole near the intersection causing traffic issues.",
    "photoPath": "/uploads/reports/report_5_1715336400000.jpg",
    "createdAt": "2024-05-10T10:00:00Z"
  }
]
```

**Submit Report:**
```json
POST /api/reports
{
  "title": "Pothole on Main Street",
  "description": "Large pothole near the intersection causing traffic issues."
}
(with multipart form-data file upload for photo)

Response:
{
  "id": 2,
  "success": true,
  "message": "Report submitted successfully"
}
```

### User Profile Routes (`/api/user`)

| Method | Endpoint      | Description              | Auth Required |
|--------|---------------|--------------------------|---------------|
| GET    | /profile      | Get current user profile | ✅ Yes        |
| GET    | /stats        | Get user stats & achievements | ✅ Yes |

**Request/Response Examples:**

**Get Profile:**
```json
GET /api/user/profile

Response:
{
  "id": 1,
  "username": "john_doe",
  "xp": 250,
  "level": 3,
  "createdAt": "2024-03-15T08:30:00Z",
  "badges": ["Park Cleaner", "Tree Hugger", "Quiz Master"]
}
```

**Get Stats:**
```json
GET /api/user/stats

Response:
{
  "totalXp": 250,
  "currentLevel": 3,
  "missionsCompleted": 4,
  "quizzesAttempted": 8,
  "quizzesCorrect": 6,
  "reportsSubmitted": 2,
  "badges": 3
}
```

---

## 🗄️ Database Schema

### Tables Overview

**users** — User account and progression data
```sql
id (INT) — Unique user identifier
username (VARCHAR) — Unique username (2-80 chars)
password (VARCHAR) — bcrypt-hashed password
xp (INT) — Total experience points
level (TINYINT) — Current level (1, 2, 3, ...)
created_at (TIMESTAMP) — Account creation date
```

**user_badges** — Badge achievements per user
```sql
id (INT) — Badge record ID
user_id (INT) — Reference to users.id
badge_name (VARCHAR) — Achievement name
earned_at (TIMESTAMP) — When badge was earned
UNIQUE(user_id, badge_name) — One badge per user max
```

**mission_completions** — Mission completion history
```sql
id (INT) — Completion record ID
user_id (INT) — Reference to users.id
mission_id (TINYINT) — Mission ID (1-8)
proof_path (VARCHAR) — Path to uploaded proof image
completed_at (TIMESTAMP) — When mission was completed
UNIQUE(user_id, mission_id) — One completion per user per mission
```

**reports** — Community issue reports
```sql
id (INT) — Report ID
user_id (INT) — Reference to users.id
title (VARCHAR) — Issue title
description (TEXT) — Detailed issue description
photo_path (VARCHAR) — Path to attached photo
created_at (TIMESTAMP) — When report was submitted
```

**quiz_attempts** — Quiz answer history
```sql
id (INT) — Attempt record ID
user_id (INT) — Reference to users.id
question_idx (TINYINT) — Question index (0-based)
correct (TINYINT) — Was answer correct? (0/1)
xp_earned (TINYINT) — XP awarded (0 if wrong)
attempted_at (TIMESTAMP) — When question was answered
```

### Relationships

- **users** ← **user_badges** (1 user : many badges)
- **users** ← **mission_completions** (1 user : many completions)
- **users** ← **reports** (1 user : many reports)
- **users** ← **quiz_attempts** (1 user : many attempts)

All foreign keys have ON DELETE CASCADE for data integrity.

---

## 🔐 Environment Configuration

Create a `.env` file in the root directory:

```env
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# Database Configuration
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=civic_sense

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# Server Configuration
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PORT=3000
NODE_ENV=development

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# Security
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SESSION_SECRET=your-very-secure-random-secret-string-minimum-32-chars

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# CORS Configuration
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CORS_ORIGIN=http://localhost:3000
```

**Environment Variables Explained:**

| Variable       | Purpose                                      | Example                |
|----------------|----------------------------------------------|------------------------|
| DB_HOST        | MySQL server hostname                        | localhost              |
| DB_PORT        | MySQL server port                            | 3306                   |
| DB_USER        | MySQL username                               | root                   |
| DB_PASSWORD    | MySQL password                               | yourpassword           |
| DB_NAME        | Database name                                | civic_sense            |
| PORT           | Node.js server port                          | 3000                   |
| NODE_ENV       | Environment (development/production)         | development            |
| SESSION_SECRET | Secret key for session encryption             | your-secret-key        |
| CORS_ORIGIN    | Frontend URL for CORS permissions             | http://localhost:3000  |

---

## 🔒 Authentication & Security

### Password Security
- Passwords are hashed using **bcryptjs** with salt rounds = 10
- Never stored in plain text
- Salted and hashed before database insertion

### Session Management
- Session-based authentication using **express-session**
- Sessions stored in memory (development) or external store (production ready)
- 7-day session expiration
- HttpOnly cookies prevent JavaScript access
- Secure flag enabled in production

### Authorization
- `requireAuth` middleware protects private routes
- User ID from session prevents cross-user access
- Unique constraint on username prevents duplicates

### Input Validation
- Username: 2-80 characters, alphanumeric + common symbols
- Password: Minimum 4 characters (consider 8+ in production)
- File uploads: Max 5 MB, image files only
- SQL injection prevention: All queries use parameterized statements

---

## 📤 File Upload System

### How Uploads Work

1. **Multer Configuration**:
   - Saves files to `public/uploads/{type}/` directories
   - Generates unique filenames with timestamp
   - Limits file size to 5 MB
   - Validates MIME type (images only)

2. **Upload Paths**:
   - Missions: `public/uploads/missions/proof_[userId]_[timestamp].[ext]`
   - Reports: `public/uploads/reports/report_[userId]_[timestamp].[ext]`

3. **Database Link**:
   - File path stored in corresponding table
   - Links between file system and database record
   - Allows retrieval and verification

### Allowed Formats
- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- GIF (.gif)

### File Size Limits
- Maximum: 5 MB per file
- Prevents storage bloat and slow uploads

---

## 🎮 Gamification System

### XP Economy

**XP Sources:**
- Missions: 10-30 XP per completion
  - Environmental missions: 15-30 XP
  - Community missions: 14-25 XP
  - Civic missions: 10-22 XP
- Quiz: 10 XP per correct answer
- Special achievements: Bonus XP (future)

**XP Distribution Example:**
- Complete "Eco Challenge" mission: +30 XP
- Answer 5 quiz questions correctly: +50 XP
- Complete "Plant a Tree": +25 XP
- Total earned: 105 XP

### Level Progression

**Current Implementation:**
- All users start at Level 1
- XP accumulates without hard level caps
- Database ready for configurable thresholds

**Future Enhancement:**
- Suggested thresholds per level:
  - Level 1: 0-99 XP
  - Level 2: 100-249 XP
  - Level 3: 250-499 XP
  - Level 4: 500+ XP

### Badge System

**Badge Mechanics:**
- Earned on mission completion or achievement
- Tied to specific actions or milestones
- Displayed on user profile
- Unique per user

**Example Badges:**
- "Park Cleaner" — Complete "Clean a Park"
- "Tree Hugger" — Complete "Plant a Tree"
- "Eco Warrior" — Complete 5 environmental missions
- "Civic Hero" — Reach Level 3
- "Quiz Master" — Answer 10 questions correctly
- "Reporter" — Submit 3 community reports

---

## 💻 Development

### Running in Development Mode

```bash
npm run dev
```

This uses **nodemon** to auto-restart the server when files change.

### Running in Production Mode

```bash
npm start
```

### Recommended Development Setup

1. **Code Editor**: VS Code or similar
2. **Database Client**: MySQL Workbench or DBeaver for query testing
3. **API Client**: Postman or Insomnia for endpoint testing
4. **Terminal**: PowerShell, bash, or zsh

### Debugging

- Enable verbose logging in `server/index.js`
- Check database queries in MySQL Workbench
- Use browser DevTools for frontend debugging
- Review logs in terminal output

### Testing Endpoints

Use Postman or curl to test endpoints:

```bash
# Test registration
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"testpass"}'

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"testpass"}'

# Get missions (requires active session)
curl -X GET http://localhost:3000/api/missions \
  -H "Cookie: connect.sid=your_session_id"
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Steps to Contribute

1. **Fork** the repository on GitHub
2. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make changes** and test thoroughly
4. **Commit with clear messages**:
   ```bash
   git commit -m "Add: feature description"
   ```
5. **Push to your branch**:
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Create a Pull Request** with detailed description

### Code Style Guidelines

- Use 2-space indentation
- Use const/let (avoid var)
- Add comments for complex logic
- Keep functions focused and DRY
- Follow naming conventions (camelCase for JS)

### Areas for Contribution

- **New Missions**: Add more civic engagement opportunities
- **Gamification Features**: Leaderboards, achievements, streaks
- **Frontend UI**: Improve design and user experience
- **Performance**: Optimize database queries and server response
- **Security**: Review and enhance security measures
- **Documentation**: Improve README and code comments
- **Testing**: Add unit and integration tests
- **Bug Fixes**: Report and fix issues

---

## 📜 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

See LICENSE file for details.

---

## 📞 Support & Contact

- **Issues**: Report bugs or request features via GitHub Issues
- **Questions**: Post questions in GitHub Discussions
- **Email**: support@civicsense.local (placeholder)

---

## 🎯 Roadmap

Planned features for future releases:

- [ ] **Leaderboards** — Competitive rankings per region/city
- [ ] **User Profiles** — Display avatars, bio, and achievements
- [ ] **Mission Comments** — Community discussion on missions
- [ ] **Advanced Reports** — Geolocation, severity levels, status tracking
- [ ] **Push Notifications** — Alerts for new missions and events
- [ ] **Mobile App** — React Native iOS/Android app
- [ ] **Payment Integration** — Reward redemption with real incentives
- [ ] **Analytics Dashboard** — Admin stats on engagement and impact
- [ ] **Multi-language** — Support for multiple languages
- [ ] **Offline Mode** — Work offline and sync when back online

---

## 🙏 Acknowledgments

- Built with **Express.js** and **MySQL**
- Inspired by civic engagement platforms like Civic Plus
- Community-driven development philosophy
- Special thanks to all contributors

---

**Ready to make your community better? Join Civic Sense today! 🌍**
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=civic_sense
SESSION_SECRET=some-long-random-string
PORT=3000
```

### 5. Run the server

```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## API Reference

### Auth
| Method | Endpoint             | Description          |
|--------|----------------------|----------------------|
| POST   | `/api/auth/register` | Create account       |
| POST   | `/api/auth/login`    | Login                |
| POST   | `/api/auth/logout`   | Logout               |
| GET    | `/api/auth/me`       | Get current session  |

### Missions
| Method | Endpoint                        | Description                 |
|--------|---------------------------------|-----------------------------|
| GET    | `/api/missions`                 | List missions + completion  |
| POST   | `/api/missions/:id/complete`    | Submit proof (multipart)    |

### Reports
| Method | Endpoint        | Description               |
|--------|-----------------|---------------------------|
| GET    | `/api/reports`  | All community reports      |
| POST   | `/api/reports`  | Submit report (multipart)  |

### Quiz
| Method | Endpoint           | Description          |
|--------|--------------------|----------------------|
| GET    | `/api/quiz`        | Get questions        |
| POST   | `/api/quiz/answer` | Submit answer        |

### User
| Method | Endpoint            | Description            |
|--------|---------------------|------------------------|
| GET    | `/api/user/profile` | Full profile + badges  |
| POST   | `/api/user/spin`    | Spin wheel (1hr CD)    |

---

## Deploying to Railway / Render

1. Push code to GitHub
2. Create a new project on Railway/Render
3. Add a **MySQL** plugin (Railway) or connect an external DB
4. Set environment variables in the dashboard (same as `.env`)
5. Deploy — done!

---

## File Uploads

Uploaded proof images and report photos are stored in:
```
public/uploads/missions/
public/uploads/reports/
```
These folders are excluded from git (`.gitignore`). On cloud deployments, swap Multer's disk storage for an S3/Cloudinary adapter.

---

## Project Structure

```
civic-sense/
├── schema.sql              # MySQL schema (run once)
├── .env.example            # Environment template
├── package.json
├── server/
│   ├── index.js            # Express app entry
│   ├── db.js               # MySQL connection pool
│   ├── middleware.js        # requireAuth guard
│   └── routes/
│       ├── auth.js
│       ├── missions.js
│       ├── reports.js
│       ├── quiz.js
│       └── user.js
└── public/
    ├── index.html          # SPA frontend
    └── uploads/            # Generated at runtime
```
