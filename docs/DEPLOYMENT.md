# Deployment, Migrations & Backup Guide (Hetzner Cloud & Azure)

Developed by **Joivora Technologies**.

## 1. Self-Hosted Hetzner Cloud (Docker + Nginx + Let's Encrypt HTTPS)

1. Provision an Ubuntu 24.04 VPS on Hetzner Cloud (`cx22` or higher) and point your domain's `A` record to the server IP.
2. Install Docker Engine & Docker Compose plugin.
3. Copy `.env.example` to `.env` and populate strong secrets (`POSTGRES_PASSWORD`, `JWT_SIGNING_KEY`, `AUTH_COOKIE_SECRET`, `ADMIN_SEED_PASSWORD`).
4. Obtain TLS certificates using Certbot:
   ```bash
   docker run --rm -p 80:80 -v $(pwd)/infrastructure/certs:/etc/letsencrypt certbot/certbot certonly --standalone -d yourdomain.com
   ```
5. Update `infrastructure/nginx/nginx.conf` to add a `listen 443 ssl http2;` block referencing `/etc/letsencrypt/live/yourdomain.com/fullchain.pem` and `privkey.pem`, and redirect HTTP 80 -> HTTPS 443.
6. Launch the full stack:
   ```bash
   docker compose up -d --build
   ```

## 2. Microsoft Azure Deployment

- **Azure Container Apps / App Service:** Build and push `./frontend/Dockerfile` and `./backend/Dockerfile` to Azure Container Registry (ACR).
- **Database:** Use **Azure Database for PostgreSQL Flexible Server** with SSL required (`SslMode=Require` in `ConnectionStrings__DefaultConnection`).
- **Secrets:** Store `JWT_SIGNING_KEY`, `RAZORPAY_KEY_SECRET`, and `SMTP_PASSWORD` in Azure Key Vault.

## 3. Entity Framework Core Database Migrations

When `.NET 10 SDK` is installed locally:
```bash
cd backend
dotnet ef migrations add InitialCreate --project src/Joivora.Wellness.Infrastructure --startup-project src/Joivora.Wellness.Api
dotnet ef database update --project src/Joivora.Wellness.Infrastructure --startup-project src/Joivora.Wellness.Api
```
In Docker/Production, `DbSeeder.SeedAsync` applies pending migrations automatically on startup (or generate idempotent SQL scripts via `dotnet ef migrations script --idempotent`).

## 4. PostgreSQL Backup & Restore

- **Automated Daily Backup (`pg_dump`):**
  ```bash
  docker exec joivora-wellness-postgres pg_dump -U wellness_app -Fc joivora_wellness > backup_$(date +%F).dump
  ```
- **Restore:**
  ```bash
  docker exec -i joivora-wellness-postgres pg_restore -U wellness_app -d joivora_wellness --clean --if-exists < backup_2026-12-18.dump
  ```

## 5. Health Monitoring

- Frontend BFF health: `GET /api/health`
- Backend .NET 10 API health: `GET /health`
