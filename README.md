# Yojana – AI-Powered Government Scheme Recommendation Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.x-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-purple)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)

## 1. Project Overview
Yojana is an AI-powered Government Scheme Recommendation Platform designed to help citizens discover government welfare schemes they are eligible for. It combines Google Gemini for natural language understanding with a transparent rule-based recommendation engine to ensure users easily find the support they need.

## 2. Problem Statement
Millions of citizens miss out on beneficial government schemes due to a lack of awareness, complex eligibility criteria, and difficult-to-understand bureaucratic jargon. Information is often scattered across multiple portals, making it overwhelmingly difficult for the average person to find the right assistance.

## 3. Solution
Yojana provides a unified platform that simplifies the discovery process through an intelligent architecture:
- Users describe themselves and their situation in natural language.
- Google Gemini extracts structured profile information from the user's input.
- A rule-based recommendation engine evaluates this profile against eligibility criteria.
- Users receive personalized government scheme recommendations based on the engine's evaluation.
- Users can compare recommended schemes to find the best fit.
- Users can also manually browse and explore all available schemes.
- Users can ask the AI assistant questions about specific schemes for simplified explanations.
- Users receive direct links to official government application portals.

## 4. Features
- 🤖 **AI-Powered Profile Extraction:** Natural language processing to intelligently extract user details.
- 🎯 **Personalized Government Scheme Recommendations:** Tailored suggestions based on individual user profiles.
- ⚙️ **Rule-Based Eligibility Engine:** Transparent and accurate evaluation of user eligibility.
- 🔍 **Explore All Schemes:** Browse a comprehensive directory of available government schemes.
- 🔎 **Search Schemes by Name:** Quickly find specific programs with text search.
- ⚖️ **Compare Government Schemes:** Evaluate multiple schemes side-by-side.
- 💬 **Ask Yojana AI Assistant:** Get easy-to-understand answers to complex scheme-related questions.
- 🔗 **Official Government Application Links:** Direct access to official application resources.
- 📱 **Responsive UI:** A seamless experience across desktop, tablet, and mobile devices.

## 5. Screenshots

Project screenshots will be added after the final UI review. The application currently includes:

- Home Page
- AI Assistant
- Explore All Schemes
- Scheme Details
- Personalized Recommendations
- Scheme Comparison

## 6. Tech Stack

**Frontend**
- React.js
- Vite
- TypeScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**AI**
- Google Gemini 3 Flash Preview

**Deployment**
- Vercel
- Render

**Version Control**
- Git
- GitHub

## 7. AI Model Used
This project utilizes **Google Gemini 3 Flash Preview** specifically for:
- Natural language profile extraction from user queries.
- Answering user questions regarding scheme details.

*Note: Eligibility recommendations are produced entirely using a deterministic, rule-based recommendation engine, not the AI model.*

## 8. Project Structure
```text
src/
├── components/          # Reusable UI components
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── FAQ.tsx
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── LaptopMockup.tsx
│   ├── Navbar.tsx
│   ├── SchemeDetailModal.tsx
│   └── Testimonials.tsx
├── pages/               # Application pages
│   ├── AIAssistantPage.tsx
│   ├── AllSchemesPage.tsx
│   └── HomePage.tsx
├── services/            # API and external service integrations
│   └── api.ts
├── App.tsx              # Root application component
├── index.css            # Global Tailwind styles
├── main.tsx             # Application entry point
└── vite-env.d.ts        # Vite environment types
```

## 9. Installation

Clone the repository and install the dependencies:

```bash
# Clone the repository
git clone https://github.com/adithyareddynakkala-droid/Yojana-Frontend.git

# Navigate into the project directory
cd Yojana-Frontend

# Install dependencies
npm install
```

## 10. Running Locally

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port specified by Vite).

## 11. Environment Variables

Create a `.env` file in the root of the project and configure the following variables:

```env
# Base URL for the backend API
VITE_API_BASE_URL=http://localhost:3000
```

## 12. Backend Repository
[Yojana Backend Repository](https://github.com/adithyareddynakkala-droid/Yojana-Backend)

## 13. Live Demo
[Yojana Live Demo](https://yojana-frontend-phi.vercel.app)

## 14. Future Enhancements
- Multi-language support to reach a broader demographic.
- Voice-based queries for improved accessibility.
- Direct integration with government portals for seamless applications.

## 15. License
This project is licensed under the MIT License.

## 16. Contributors
- [Adithya Reddy Nakkala](https://github.com/adithyareddynakkala-droid)
- [Team Member Placeholder]
