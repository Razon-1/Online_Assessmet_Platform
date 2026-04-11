# Online Assessment Platform

A modern, full-featured online examination and test management platform built with React, TypeScript, and Vite.

## Table of Contents
- [Features](#features)
- [Setup Instructions](#setup-instructions)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Technologies](#technologies)
- [MCP Integration](#mcp-integration)
- [AI Tools for Development](#ai-tools-for-development)
- [Offline Mode](#offline-mode)

## Features

- **Candidate Module**
  - Secure login and authentication
  - Real-time exam interface with timer
  - Multiple question types support
  - Answer submission and result tracking
  - Behavioral tracking during exams
  - Result/Score Screen

- **Employer Module**
  - Dashboard with test management
  - Create and manage tests
  - Add questions with various formats
  - Candidate management and tracking
  - Test analytics and performance metrics

- **Shared Features**
  - Role-based access control
  - Form validation (Zod)
  - Responsive UI with Tailwind CSS
  - State management (Redux Toolkit)
  - Data fetching (React Query)

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Online_Assessmet_Platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (if needed)
   Create a `.env` file in the root directory:
   ```
   VITE_API_URL=<your-api-endpoint>
   VITE_APP_NAME=Assessment Platform
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

### Code Quality

Run linting:
```bash
npm run lint
```



## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint validation |

## Technologies

- **Frontend Framework**: React 18.2
- **Language**: TypeScript 5.2
- **Build Tool**: Vite 5.0
- **State Management**: Redux Toolkit 1.9
- **Form Handling**: React Hook Form 7.48
- **Validation**: Zod 3.22
- **HTTP Client**: Axios 1.6
- **Styling**: Tailwind CSS 3.3
- **Routing**: React Router DOM 6.20
- **Data Fetching**: TanStack React Query 5.28

## MCP Integration

### Current MCP Opportunities

While this project doesn't currently use MCP servers, here are valuable integration opportunities:

#### 1. **Supabase MCP** (Database & Authentication)
   - **Use Case**: Replace current auth service with real-time database
   - **Benefits**: 
     - Real-time exam progress tracking
     - Instant candidate notifications
     - Built-in PostgreSQL with RLS (Row Level Security)
   - **Implementation**: Connect to Supabase for user management, exam data, and result storage

## AI Tools for Development



#### 1. **GitHub Copilot** 

#### 2. **Claude (Claude AI)** 
#### 3. **ChatGPT** 


## Deployment

This project is fully compatible with **Vercel**:

```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Deploy on Vercel
# 1. Go to vercel.com
# 2. Select your repository
# 3. Click Deploy (Vercel auto-detects Vite)
```

Vercel will automatically:
- Run: `npm run build`
- Set output directory: `dist/`
- Deploy and assign URL

---

## Contributing

1. Create a feature branch
2. Follow code style (ESLint config)
3. Write tests for new features
4. Submit PR with description

## License

[Add your license here]

## Support

For issues, questions, or contributions, please open an issue or contact the team.
