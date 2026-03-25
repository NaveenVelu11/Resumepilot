# ResumeAI Builder

A production-ready Resume Builder SaaS built with the MERN stack.

## Features
- JWT Authentication (Register/Login)
- Multi-step resume builder (Personal, Education, Experience, Skills, Projects)
- Live preview with 3 templates (Modern, Classic, Minimal)
- Dynamic theme color picker
- PDF export via Puppeteer
- AI bullet improvement & summary generation (OpenAI)
- ATS scoring system
- Auto-save every 5 seconds
- Public resume sharing via unique link
- Dark mode toggle

---

## Project Structure

```
resume-ai-builder/
├── server/                  # Express + MongoDB backend
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/     # authController, resumeController, aiController, pdfController
│   │   ├── middleware/      # auth.js, error.js
│   │   ├── models/          # User.js, Resume.js
│   │   ├── routes/          # auth.js, resume.js, ai.js, pdf.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
└── client/                  # React + Vite + Tailwind frontend
    ├── src/
    │   ├── components/
    │   │   ├── FormSections/ # PersonalInfo, Education, Experience, Skills, Projects
    │   │   ├── Navbar.jsx
    │   │   ├── ResumePreview.jsx
    │   │   ├── TemplateSelector.jsx
    │   │   └── AtsScore.jsx
    │   ├── pages/            # Login, Register, Dashboard, Builder, PublicResume
    │   ├── store/            # Redux slices (auth, resume)
    │   ├── services/api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)
- OpenAI API key (optional, for AI features)

---

### 1. Backend Setup

```bash
cd resume-ai-builder/server
npm install
```

Create `.env` file (copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/resumeai
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_api_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the server:
```bash
npm run dev
```

---

### 2. Frontend Setup

```bash
cd resume-ai-builder/client
npm install
npm run dev
```

Open: http://localhost:5173

---

## API Routes

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Resumes
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/resumes | Get all user resumes |
| POST | /api/resumes | Create resume |
| GET | /api/resumes/:id | Get single resume |
| PUT | /api/resumes/:id | Update resume |
| DELETE | /api/resumes/:id | Delete resume |
| PATCH | /api/resumes/:id/toggle-public | Toggle public sharing |
| GET | /api/resumes/public/:publicId | Get public resume |

### AI
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/ai/improve | Improve text (bullet/summary/ats) |
| POST | /api/ai/ats-score | Calculate ATS score |

### PDF
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/pdf/:id | Download resume as PDF |

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port (default: 5000) | No |
| MONGO_URI | MongoDB connection string | Yes |
| JWT_SECRET | Secret key for JWT signing | Yes |
| JWT_EXPIRE | JWT expiry (e.g. 7d) | Yes |
| OPENAI_API_KEY | OpenAI API key for AI features | No |
| CLIENT_URL | Frontend URL for CORS | Yes |
| NODE_ENV | development or production | No |

---

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Redux Toolkit, Framer Motion, React Hook Form
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **PDF**: Puppeteer
- **AI**: OpenAI GPT-3.5-turbo
