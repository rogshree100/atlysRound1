📘 foo-rum — A Minimal Social Feed Built with Next.js

foo-rum is a lightweight social-feed application built with Next.js, React, and Tailwind CSS.
It demonstrates clean component-driven UI, simple client-side authentication, session-based post storage, and a minimal demo feed experience.

The goal of this project is to showcase:

a clean, frontend-only social feed,

local/session storage based persistence,

authentication flows without a backend,

component-driven and reusable UI,

good UX with modal prompts, editor controls, and a responsive layout.

🚀 Features
✔ Authentication (No Backend Required)

Email-only login/signup using sessionStorage.

Default demo users supported (defined in constants/auth).

Sign-in, sign-up, sign-out flows.

Auth state persists across refresh using sessionStorage.

✔ Social Feed

Users can:

Publish text posts

View feed sorted by newest first

See their own posts after login

Unauthenticated users:

See a demo feed (read-only)

Cannot publish or interact (modal prompt displayed)

✔ Rich Post UI

Each post item includes:

Author display

Timestamp ("time ago" format)

Random emoji for flavor

Action buttons: Like, Comment, Repost, Share

✔ Post Editor

A lightweight editor featuring:

Inline formatting buttons (UI only, not functional)

Emoji + textarea

Publish button (requires auth)

Immediate feed update after publish

✔ Responsive & Clean UI

Tailwind CSS provides consistent spacing, typography, and layout

Fully responsive for mobile → desktop

Minimalistic clean aesthetic

▶️ Running the Project
Install dependencies:
npm install

Start dev server:
npm run dev

Build for production:
npm run build