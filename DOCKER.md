# Semester Mentor AI with Docker Compose

Use Docker Desktop with Linux containers or Docker Engine with Compose v2.20.2 or newer.
Run commands from the repository root.

1. Keep your existing `Backend/.env`. On a fresh checkout, copy
   `Backend/.env.example` to `Backend/.env` and fill in the values.
   Set `MONGO_URI`, a private `JWT_SECRET`, and `GEMINI_API_KEY`.
   Configure Cloudinary for file storage and Gmail for email reminders.
2. Choose one database option below and run its startup command.
3. Open [Semester Mentor](http://localhost/). The API also responds at
   [port 5000](http://127.0.0.1:5000/) on the Docker host.

## Local MongoDB

```powershell
docker compose -f docker-compose.yml -f compose.local.yml up -d --build --wait
docker compose -f docker-compose.yml -f compose.local.yml ps
docker compose -f docker-compose.yml -f compose.local.yml down
```

The first command starts the stack. The second checks status and the third
stops it. This option overrides `MONGO_URI` for the container only. MongoDB
starts empty, stores data in the `mongo-data` volume and has no published
host port. Stop this stack before switching to an external database.

## External MongoDB

Run `docker compose up -d --build --wait`. Compose uses the MongoDB instance specified in `MONGO_URI`. For MongoDB running
on the Docker Desktop host, use `host.docker.internal` in place of localhost.
The API waits for MongoDB before accepting traffic. For an Atlas SRV lookup
error, check the cluster status, hostname and DNS resolution on the host.

## Service configuration

Nginx serves the React build on port 80 and forwards `/api/` and `/uploads/`
to Express. The frontend image uses relative URLs and ignores local Vite env files.
The backend receives its environment at runtime. Re-run the startup command
after changing code or settings.

Use `docker compose ps` for status and `docker compose logs -f` for logs.
Run `docker compose down` to stop and remove the containers. The named volume
for uploads survives this command. Existing files in `Backend/uploads` are
not copied into the volume.
