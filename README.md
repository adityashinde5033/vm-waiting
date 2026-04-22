# KetoyVM Waiting API

Node.js + Express API for the waitlist flow.

## Features

- POST /send endpoint
- Sends email via Resend
- Also sends payload to Google Apps Script
- Returns success if Resend succeeds, even if Google Apps Script fails

## Local Run

1. Install dependencies:

   npm install

2. Create env file:

   cp .env.example .env

3. Fill secrets in .env:

   RESEND_API_KEY
   RESEND_FROM_EMAIL

4. Start server:

   npm start

5. Test endpoint:

   curl -X POST http://localhost:3000/send -H "Content-Type: application/json" -d '{"to_email":"delivered@resend.dev","name":"John Doe","country":"India"}'

## Push To GitHub

Repository URL:

https://github.com/adityashinde5033/vm-waiting.git

Run from project root:

1. git init
2. git branch -M main
3. git remote add origin https://github.com/adityashinde5033/vm-waiting.git
4. git add .
5. git commit -m "Initial commit"
6. git push -u origin main

If remote already exists, update it:

git remote set-url origin https://github.com/adityashinde5033/vm-waiting.git

## Deploy To Vercel

1. Install Vercel CLI:

   npm i -g vercel

2. Login:

   vercel login

3. Deploy from project root:

   vercel

4. Add environment variables in Vercel project settings:

   RESEND_API_KEY
   RESEND_FROM_EMAIL
   GOOGLE_APPS_SCRIPT_URL

5. Production deploy:

   vercel --prod

## API Contract

See SEND_ROUTE_USAGE.md for request/response examples.
