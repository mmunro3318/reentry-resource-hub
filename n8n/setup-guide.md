# n8n Docker Setup Guide

Self-hosted n8n instance with Cloudflare tunnel to `n8n.munrodev.uk`.

## Pre-requisites

- **Docker Desktop** installed and running
- **Git Bash note:** Run `export MSYS_NO_PATHCONV=1` before any docker commands (prevents Git Bash from mangling Unix paths)

## Setup Steps

### 1. Start Docker Desktop

Open the Docker Desktop app and wait for the engine to be ready (system tray icon stops animating).

### 2. Navigate to n8n directory

```bash
cd n8n/
```

### 3. Create `.env` from template

```bash
cp .env.example .env
```

### 4. Generate encryption key

```bash
node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
```

Copy the output and paste it as the `N8N_ENCRYPTION_KEY` value in `.env`.

> This key encrypts stored credentials in n8n. Back it up — losing it means re-entering all credentials.

### 5. Configure Cloudflare tunnel token

1. Go to [Cloudflare Zero Trust](https://one.dash.cloudflare.com/) → **Networks** → **Tunnels**
2. Find your existing `n8n.munrodev.uk` tunnel → **Configure**
3. Copy the tunnel token and paste it into `.env` as `CLOUDFLARE_TUNNEL_TOKEN`
4. Under the **Public Hostname** tab, add or verify this route:

| Public hostname | Service         |
|-----------------|-----------------|
| `n8n.munrodev.uk`   | `http://n8n:5678` |

Since `cloudflared` runs inside the same docker-compose network, it reaches n8n by service name — the target must be `http://n8n:5678`, not `http://localhost:5678`.

### 6. Start services

```bash
docker compose up -d
```

### 7. Check status

```bash
docker compose ps
```

Both `n8n` and `cloudflared` should show status "running".

### 8. View logs (optional)

```bash
docker compose logs -f n8n
```

Press `Ctrl+C` to exit the log stream.

### 9. Access n8n UI

Open [http://localhost:5678](http://localhost:5678) in your browser. On first run, you'll see the owner account setup screen.

### 10. Create owner account

Enter your email, name, and password. This is a one-time setup — the account is persisted in the Docker volume.

### 11. Verify tunnel

After completing owner setup, confirm that [https://n8n.munrodev.uk](https://n8n.munrodev.uk) loads the n8n UI.

## Stopping / Restarting

```bash
# Stop (data persists in volume)
docker compose down

# Restart
docker compose up -d

# Full reset — destroys all data (workflows, credentials, etc.)
docker compose down -v
```

## Verification Checklist

- [ ] `docker compose ps` shows both services running
- [ ] `http://localhost:5678` loads the n8n UI
- [ ] Owner account created successfully
- [ ] `https://n8n.munrodev.uk` loads the n8n UI through the tunnel
- [ ] n8n Settings → Webhook URL shows `https://n8n.munrodev.uk`
