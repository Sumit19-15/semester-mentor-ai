# Semester Mentor AI

Semester Mentor helps students turn a syllabus into a study plan and keep course materials organized by subject. You can track topics, review previous years’ exam questions, and ask an AI mentor for help while you study.

## Try the demo

Select **Login** on the home page, choose **Fill demo credentials**, then select **Login** to explore the shared account.

| Email | Password |
| --- | --- |
| `test@gmail.com` | `test@1234` |

Other visitors can see your chats, uploads, and changes. Use sample data only and leave the login details unchanged.

## What you can do

- Set up your semester and see your subjects on the dashboard.
- Add topics to a subject and track your progress.
- Keep notes, learning resources, and past exam papers together.
- Generate a study plan and ask follow-up questions in mentor or module chat.
- Receive email reminders when Gmail is configured.

The frontend uses React, Vite, and Tailwind CSS. The Express API runs on Node.js and stores data in MongoDB.

## Screenshots

The dashboard shows syllabus completion for each subject alongside totals for modules, study plans, and completed courses.

![Semester dashboard with nine subjects and individual progress bars](docs/screenshots/dashboard.png)

<details>
<summary>Explore the landing page, subject workspace, study plan, and mentor chat</summary>

### Landing page

![Semester Mentor welcome page with a sample course dashboard](docs/screenshots/landing.png)

### Subject workspace

![Object Oriented System Design with all six topics complete, recent notes, and quick resources](docs/screenshots/subject-workspace.png)

### AI-generated study plan

![Eight-day study plan with daily tasks, weekly goals, and two days completed](docs/screenshots/study-plan.png)

### Mentor chat

![Mentor chat with pinned subjects, past conversations, and prompts for planning and writing](docs/screenshots/mentor-chat.png)

</details>

## Quick start with Docker

Use Docker Desktop with Linux containers or Docker Engine with Compose v2.20.2 or newer. Run the PowerShell commands from the repository root.

On a fresh checkout, create the backend configuration. Skip this step if you already have `Backend/.env`.

```powershell
Copy-Item Backend/.env.example Backend/.env
```

Set `JWT_SECRET` to a long, random value and add your `GEMINI_API_KEY` in `Backend/.env`. This command starts the frontend, API, and a local MongoDB instance.

```powershell
docker compose -f docker-compose.yml -f compose.local.yml up -d --build --wait
```

Open [Semester Mentor](http://localhost/) and create an account. To check the backend, open the [API status endpoint](http://127.0.0.1:5000/). It should return `{"message":"Semester Mentor API is running!"}`.

Stop the stack while keeping your local database volume with this command.

```powershell
docker compose -f docker-compose.yml -f compose.local.yml down
```

See the [Docker guide](DOCKER.md) for external MongoDB setup and troubleshooting.

## Local development without Docker

Use Node.js 22.13 or newer, npm, and a running MongoDB instance. Create `Backend/.env` as described above. The default `MONGO_URI` points to MongoDB on `127.0.0.1:27017`. Change it if your database runs elsewhere.

Start the API in one terminal from the repository root.

```powershell
cd Backend
npm ci
npm run dev
```

Open a second terminal at the repository root. Skip the copy command if `frontend/.env` already exists.

```powershell
cd frontend
Copy-Item .env.example .env
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173/). If you change the API port, update `VITE_API_URL` in `frontend/.env` to match and keep the `/api` suffix.

## Configuration

Keep credentials in `Backend/.env`. The browser can read values prefixed with `VITE_`.

| Feature | Backend settings |
| --- | --- |
| Database | `MONGO_URI` supplies the connection string. Local Docker Compose overrides it automatically. |
| Authentication | `JWT_SECRET` signs login tokens. |
| AI features | `AI_PROVIDER` defaults to `gemini`. Curriculum generation uses `GEMINI_API_KEY` even when another provider handles chat. |
| File uploads | Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. |
| Email reminders | Set `GMAIL_USER_EMAIL` and `GMAIL_APP_PASSWORD`. |

The [backend example](Backend/.env.example) includes model settings and options for OpenAI and custom providers. The [frontend example](frontend/.env.example) contains the local API URL.

## Frontend checks

From `frontend/`, run `npm run lint` to check the source and `npm run build` to create a production build in `dist/`.
