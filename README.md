<div align="center">

# 📝 Testify

**An online CEFR English testing platform, with an AI examiner that grades your writing.**

<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
<img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
<img src="https://img.shields.io/badge/Groq-Llama_3.3_70B-F55036?style=flat-square" alt="Groq Llama 3.3 70B" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />

</div>

## ✨ Features

- **Quick test**: a timed quiz with 30 seconds per question
- **Mock CEFR test**: a reading section plus an AI-checked writing task
- **AI writing examiner**: your essay is scored out of 75 on task achievement, lexical resource, grammatical range and coherence, and mapped to a CEFR level (Below B1 → C1). Powered by Llama 3.3 70B on Groq.
- **Certificate-style results page** with Reading and Writing scores
- **Personal dashboard** after sign-up (Supabase Auth)
- Light and dark themes, and a landing page in Uzbek

## 🧱 Tech stack

React · Vite · React Router · Tailwind CSS · Supabase Auth · Groq SDK (`llama-3.3-70b-versatile`) · Lucide and React Icons

## 🚀 Run it locally

```bash
git clone https://github.com/eldor-firdavsov/Testify.git
cd Testify
npm install
npm run dev
```

Create a `.env` file:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_GROQ_API=...
```

> ⚠️ The Groq call currently runs in the browser (`dangerouslyAllowBrowser`). That's fine for local development, but before a public deploy, move it into a server function so the API key isn't shipped to visitors.
