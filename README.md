# InfoSec Prep — COMP 421

AI-powered exam prep app for Information Security (FC College University).

## Features
- 💬 AI Tutor chat (powered by Claude Haiku)
- 📋 Cheat Sheet with all 12 lectures organized by topic
- 🎯 Practice Quiz with 12 exam-style questions

## Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/infosec-prep.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. In **Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your key from [console.anthropic.com](https://console.anthropic.com)
4. Click **Deploy**

## Local Development
```bash
npm install
cp .env.example .env.local
# Add your API key to .env.local
npm run dev
```
