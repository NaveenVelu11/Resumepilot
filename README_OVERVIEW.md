# Resume Pilot - Premium AI Resume Builder

Resume Pilot is a state-of-the-art, enterprise-grade SaaS platform designed for high-fidelity resume creation and professional PDF exports. Built with a modern MERN stack and a Canva-inspired workspace, it offers a seamless blend of design flexibility and technical precision.

## 🚀 Key Features

### 1. Canva-Inspired Editor Workspace
- **Centered Design Canvas**: A physical-feeling "paper" workspace with multi-layered shadows and smooth zoom controls.
- **Floating Toolbar**: Glass-morphism control bar for real-time zoom adjustments (0.5x to 1.5x) and UI resetting.
- **Live Preview**: Real-time synchronization between the form editor and the design canvas.

### 2. High-Fidelity PDF Engine (Puppeteer Architecture)
- **Visual Parity Logic**: When a user clicks "Export PDF", the backend launches a headless Puppeteer browser that visits a dedicated, UI-stripped route (`/print/:id`). This ensures the PDF is a 1:1 pixel-perfect match of the on-screen design.
- **Smart Asset Waiting**: The engine uses a custom `window.resumeDataLoaded` flag. Puppeteer waits for this flag to become `true`, ensuring all fonts, remote images, and dynamic data are fully rendered before capturing the PDF.
- **"Preparing Your Design" Overlay**: A premium, animated progress screen that overlays the UI during the PDF generation process to keep the user engaged.
- **Direct Streaming**: The generated buffer is streamed directly to the client with appropriate `Content-Disposition` headers for an instant download.

### 3. Smart Form & State Management
- **Redux-Driven Architecture**: The entire resume state is managed via Redux Toolkit (`resumeSlice.js`). Any change in the multi-step form is instantly reflected in the state and synchronized with the database via an intelligent auto-save debounce mechanism.
- **Multi-Step Intelligence**: The builder is divided into logical steps (Personal, Experience, Education, etc.). Each step communicates with the central state, ensuring data persistence even when switching between design and editing modes.

### 4. AI-Powered Resume Import
- **PDF Parsing**: Users can upload existing resumes. The system sends the file to a specialized `/ai/parse-resume` backend endpoint.
- **Intelligent Extraction**: The backend (powered by OpenAI) extracts structured JSON data from the uploaded PDF, mapping it to the Resume Pilot schema.
- **Auto-Fill Integration**: Once parsed, the data is intelligently merged into the active Redux state, instantly populating all form fields and updating the live preview.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18+ (Vite)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + Custom CSS Variables (Tokens)
- **Animations**: Framer Motion
- **Icons**: Lucide React / React Icons
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js & Express
- **Database**: MongoDB (Mongoose)
- **PDF Engine**: Puppeteer (Headless Chrome)
- **Auth**: JSON Web Tokens (JWT) & BcryptJS
- **Validation**: Express Validator

---

## 📂 Project Structure

### Client (`/client`)
- `src/pages/Builder.jsx`: The main design workspace.
- `src/pages/PrintView.jsx`: The high-fidelity render target for Puppeteer.
- `src/components/ResumePreview.jsx`: The core engine that renders all templates.
- `src/tokens.css`: The source of truth for the design system.

### Server (`/server`)
- `src/controllers/pdfController.js`: Orchestrates the Puppeteer PDF generation.
- `src/routes/resume.js`: Handles all CRUD operations for user resumes.
- `src/models/Resume.js`: The central schema defining the resume structure.

---

## 📦 How to Run Locally

1. **Clone the repository.**
2. **Server Setup**:
   - `cd server`
   - `npm install`
   - Create a `.env` with `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
   - `npm run dev`
3. **Client Setup**:
   - `cd client`
   - `npm install`
   - `npm run dev`
4. **Access**: Open `http://localhost:5173` in your browser.

---

*Built with precision for the modern professional.*
