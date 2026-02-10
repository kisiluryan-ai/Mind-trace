# SoulTalk Foundation

**SoulTalk** is a safe, anonymous, and supportive online platform where individuals facing mental health challenges can share their experiences, connect with peers, and find hope. This repository contains the initial full-stack foundation for SoulTalk, a non-profit mental health peer-support platform.

---

## Current Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js + Express
- **Database:** Placeholder only (not configured)

---

## Project Structure

```text
.
├── package.json
├── server.js
└── public
    ├── css
    │   └── styles.css
    ├── js
    │   └── main.js
    └── pages
        ├── home.html
        ├── support-groups.html
        ├── community-guidelines.html
        └── crisis-resources.html
```

---

## Routes

- `/` → Home
- `/support-groups` → Support groups
- `/community-guidelines` → Community guidelines
- `/crisis-resources` → Crisis resources
- `/api/status` → Backend status + database placeholder

---

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.
