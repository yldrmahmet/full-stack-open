# Full Stack Open

My solutions for [Full Stack Open](https://fullstackopen.com/en/), the web development course of the University of Helsinki. I completed Parts 0-5 (116 exercises) with grade 5 in December 2026.

| Folder | What is inside |
| --- | --- |
| `part0` | Diagrams of the messages between a browser and a server |
| `part1` | First React apps: course info, feedback counter, anecdotes |
| `part2` | Phonebook and country search, with data from a server |
| `part3` | REST APIs for the notes app and the phonebook (Express, MongoDB) |
| `part4` | Blog list API with users, token login and tests |
| `part5` | Blog list app in React, with end-to-end tests |

## Main project: blog list

Users log in, add blogs, like them and remove their own blogs.

- **Backend** (`part4/bloglist-backend`): Node.js, Express, MongoDB, Mongoose, JWT. Tested with node:test and supertest.
- **Frontend** (`part5/bloglist-frontend`): React, React Router, Material UI. Tested with Vitest and React Testing Library.
- **End-to-end tests** (`part5/bloglist-e2e`): Playwright, in Chromium and WebKit.

## Run it

The backend needs a `.env` file with `MONGODB_URI`, `TEST_MONGODB_URI`, `SECRET` and `PORT=8001`.

```bash
cd part4/bloglist-backend && npm install && npm run dev
cd part5/bloglist-frontend && npm install && npm run dev
```

[DECISIONS.md](DECISIONS.md) explains why some parts of the code differ from the course.
