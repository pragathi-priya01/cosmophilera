# COSMOPHILERA

Cosmophilera is a premium full-stack AI-powered cultural discovery and exploration platform designed to foster empathy, respect, and global understanding. 

Unlike conventional travel guides that focus on coordinates, hotels, or scenery, Cosmophilera helps travelers, students, and professionals understand values, etiquette, dining rules, language, and taboos before they enter a new society.

---

## Technical Stack

* **Frontend**: React.js, TypeScript, Vite, Tailwind CSS, Framer Motion, Axios, React Router, Lucide Icons
* **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT Authentication
* **AI Engine**: Google Gemini API SDK (enriched with MongoDB country database & automated offline fallback engine)

---

## Folder Architecture

```
rexplore/
├── client/                     # Frontend Vite + React + TS
│   ├── public/                 # Static public assets
│   ├── src/
│   │   ├── assets/             # SVG and image assets
│   │   ├── components/         # Shared layouts (Navbar, Footer, ProtectedRoute)
│   │   ├── context/            # AuthContext (state, tokens, preferences)
│   │   ├── pages/              # Onboarding, Detail, Compare, Country Intelligence AI, Community, Profile pages
│   │   ├── App.tsx             # Route configurations
│   │   ├── main.tsx            # App bootstrap
│   │   └── index.css           # Global typography & glassmorphism style rules
│   ├── tailwind.config.js      # Custom theme palettes
│   └── vite.config.ts          # Compilation configurations
├── server/                     # Backend Node + Express API
│   ├── config/                 # DB connectors & seed data fallback
│   ├── controllers/            # Logic (Auth, Countries, Compare, AI, Community)
│   ├── middleware/             # Protected session validation, error boundaries
│   ├── models/                 # Mongoose database models (User, Country, Post)
│   ├── routes/                 # Express API routing mappings
│   ├── services/               # Country Intelligence AI engine & fallback rules
│   ├── seed.js                 # Initial data seeder (detailed country information)
│   ├── .env                    # Active configurations (ports, JWT secrets, key settings)
│   └── index.js                # Main server setup
└── README.md                   # Installation & walkthrough reference guide
```

---

## Installation & Setup

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **MongoDB** (local connection `mongodb://127.0.0.1:27017` or MongoDB Atlas URI; automated in-memory MongoDB fallback supported)

### Step 1: Configure Environment Variables
Inside `server/`, verify `.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cosmophilera
JWT_SECRET=cosmophilera_secret_key_12345
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

### Step 2: Install Backend Dependencies & Seed Database
```bash
cd server
npm install
npm run seed
```
*(The seeder populates detailed cultural profiles for Japan, India, Italy, Brazil, and Morocco)*

### Step 3: Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## Running the Application

### 1. Start Express Backend Server
In the `server/` directory:
```bash
cd server
npm run dev
```
*(Server listens on http://localhost:5000)*

### 2. Start Vite Frontend Development Client
In a separate terminal, inside the `client/` directory:
```bash
cd client
npm run dev
```
*(Vite hosts the frontend UI on http://localhost:5173)*

---

## Feature Walkthrough

### 1. Authentication & Onboarding
Create an account with your name, email, password, purpose (Travel, Work, Study, Business), and favorite culture interests. Your profile saves favorite countries and updates settings seamlessly.

### 2. Interactive Discovery Hub
Filter countries by regions (Asia, Europe, etc.) or search directly by keywords. Access tabs explaining History, Core Values, Greetings, dining behaviors, DOs/DONTs, traditional festivals, food habits, and language pronunciation tables.

### 3. Culture Comparison
Select any two countries to contrast values, DOs/DONTs, and etiquette habits in a side-by-side card comparison layout.

### 4. Specialized Country Intelligence AI (Flagship Feature)
Conversational AI guide that provides factual knowledge, travel guidance, work expectations, study opportunities, dining rules, local laws, and taboos worldwide:
* **Overviews**: Ask *"Tell me about Japan"* for a structured breakdown.
* **Specific Queries**: Ask *"Is tipping expected in Japan?"* for a direct, focused answer.
* **Comparisons**: Ask *"Compare India and Germany"* for a side-by-side comparative analysis.
* **Interactive Chips**: Click suggested follow-up chips to explore deeper questions seamlessly.

### 5. Community Social Feed
Post stories of cultural experiences, like community posts, and reply to fellow travelers.
