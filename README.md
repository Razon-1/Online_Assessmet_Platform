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

### Deploy to Vercel (Step-by-Step)

This project is fully compatible with **Vercel**. Follow these steps to deploy:

#### **Step 1: Push Code to GitHub**

1. **Create a GitHub repository** (if you haven't already)
   - Go to [github.com/new](https://github.com/new)
   - Create a new repository named `Online_Assessmet_Platform`
   - Don't initialize with README (you already have one)

2. **Initialize Git and push code**
   ```bash
   cd f:\Online_Assessmet_Platform
   git init
   git add .
   git commit -m "Initial commit: Assessment platform setup"
   git branch -M main
   git remote add origin https://github.com/<your-username>/Online_Assessmet_Platform.git
   git push -u origin main
   ```

3. **Verify on GitHub**
   - Go to your repository URL
   - Check that all files are there

#### **Step 2: Deploy on Vercel**

##### **Option A: Deploy with GitHub Integration (Recommended)**

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click **"Sign Up"** or **"Log In"** (use GitHub account for easiest setup)

2. **Connect GitHub Repository**
   - Click **"New Project"**
   - Click **"Import Git Repository"**
   - Search for `Online_Assessmet_Platform`
   - Click **"Import"**

3. **Configure Project Settings**
   ```
   Project Name: online-assessment-platform
   Framework Preset: Vite
   Build Command: npm run build (auto-detected)
   Output Directory: dist (auto-detected)
   Install Command: npm install
   ```
   - These are usually auto-detected ✅
   - Click **"Deploy"**

4. **Wait for Deployment**
   - Vercel will build and deploy automatically
   - Takes ~2-3 minutes
   - You'll see a **"Production"** URL when done

##### **Option B: Deploy from Desktop with Vercel CLI**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Authenticate with Vercel**
   ```bash
   vercel login
   ```
   - This opens a browser to authenticate with GitHub

3. **Deploy from Project Directory**
   ```bash
   cd f:\Online_Assessmet_Platform
   vercel
   ```
   - Answer the prompts:
     - "Set up and deploy?" → **Y**
     - "Which scope?" → Select your account
     - "Link to existing project?" → **N**
     - "Project name?" → `online-assessment-platform`
     - "In which directory?" → `./`
     - "Modify vercel.json?" → **N**

4. **Get Your Live URL**
   ```
   Production: https://online-assessment-platform.vercel.app
   ```

#### **Step 3: Verify Deployment**

✅ **Access your deployed app**
- Click the production URL from Vercel dashboard
- Test logging in as a candidate/employer
- Verify all features work

#### **Step 4: Add Environment Variables (if needed)**

1. **Go to Vercel Project Settings**
   - Dashboard → Select your project
   - Settings → **Environment Variables**

2. **Add Variables** (if using API)
   ```
   VITE_API_URL = https://api.example.com
   VITE_APP_NAME = assessment-platform
   ```
   - These match your `.env` file variables

3. **Redeploy After Adding Variables**
   ```bash
   vercel --prod
   ```

#### **Step 5: Custom Domain (Optional)**

1. **Add Custom Domain**
   - Vercel Dashboard → Settings → Domains
   - Enter your domain (e.g., `assessments.yourcompany.com`)
   - Follow DNS configuration instructions

2. **Update DNS Records**
   - Add `CNAME` or `A` record pointing to Vercel
   - Wait 24-48 hours for propagation

#### **Step 6: Enable Auto-Deployment**

✅ **Automatic deployment on every push:**
- Go to Vercel project settings
- **Git** section
- Vercel automatically deploys when you push to `main`

```bash
# Every push to main triggers auto-deployment
git add .
git commit -m "Fix: update exam timer"
git push origin main  # Auto-deploys! 🚀
```

### Troubleshooting Deployment Issues

| Issue | Solution |
|-------|----------|
| **Build fails** | Check `npm run build` locally first. Run `vercel logs` |
| **Cannot find module** | Verify all imports use correct paths. Run `npm install` |
| **API requests fail** | Add `VITE_API_URL` environment variable to Vercel |
| **White blank screen** | Check browser console for errors. Verify build output |
| **TypeScript errors** | Run `npm run lint` locally. Fix issues before pushing |

### Verify Successful Deployment

✅ **Your app is deployed when you see:**
- Production URL in Vercel dashboard (✅ Assigned)
- No failed builds in Deployments tab
- App loads without errors in browser
- Can navigate between Candidate/Employer modules

### Access Your Deployed App

```
Live URL: https://your-project.vercel.app
Dashboard: https://vercel.com/dashboard
Analytics: View traffic, errors, and performance
```

### Rollback to Previous Deployment

If something breaks:
1. Go to Vercel Dashboard → Deployments
2. Find the previous successful deployment
3. Click the **three dots** → **Promote to Production**

### Update Your App After Deployment

The deployment is now **live and continuous**:

```bash
# Make changes locally
git add .
git commit -m "Feature: add new question type"
git push origin main

# ✅ Vercel automatically deploys your changes
# → Check dashboard for status
# → Visit your URL to see updates (may take 1-2 min)
```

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
