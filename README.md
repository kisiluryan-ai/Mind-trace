# SoulTalk Foundation

SoulTalk is a safe, anonymous, and supportive online platform where individuals facing mental health challenges can share their experiences, connect with peers, and find hope.

This repository contains the **foundation setup** only (no full auth and no database integration yet).

## Current stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: Placeholder only (not configured)

## Project structure

```text
.
├── package.json
├── server.js
├── src
│   ├── config
│   │   └── constants.js
│   └── routes
│       ├── api.js
│       └── web.js
└── public
    ├── css
    │   └── styles.css
    ├── js
    │   └── main.js
    └── pages
        ├── 404.html
        ├── home.html
        ├── support-groups.html
        ├── community-guidelines.html
        └── crisis-resources.html
```

## Web routes
- `/` → Home
- `/support-groups` → Support Groups
- `/community-guidelines` → Community Guidelines
- `/crisis-resources` → Crisis Resources
- `/api/status` → Backward-compatible redirect to `/api/v1/status`
- `*` → 404 page

## API placeholders (`/api/v1`)
- `GET /status` → backend status + database placeholder
- `POST /auth/anonymous-session` → anonymous auth placeholder
- `GET /stories` → stories feed placeholder
- `POST /stories` → create story placeholder
- `GET /support-groups` → groups placeholder
- `POST /support-groups/:groupId/posts` → group posting/commenting placeholder
- `POST /moderation/reports` → moderation/reporting placeholder
- `GET /crisis-resources` → dynamic crisis resources placeholder

All placeholder endpoints return `501 Not Implemented` until those features are built.

## Next implementation steps
- Implement user authentication (anonymous profiles)
- Add database integration for posts and stories
- Build support group functionality with posting and commenting
- Add moderation tools and reporting system
- Integrate crisis support resources dynamically

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.
