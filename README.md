# Kriwheel Labs website

Marketing site for [kriwheel.com](https://kriwheel.com). Next.js 16 (App Router, Cache Components), React 19, Tailwind 4, pnpm.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000 (the /design-system reference page works here only)
pnpm test         # unit tests
pnpm build        # production build
```

Project rules are in `CLAUDE.md`; the design system and motion specs are in `docs/`.

## Deploy (own server: GitHub builds, the server pulls)

```
push to main -> GitHub Actions: lint, type check, tests -> build image -> ghcr.io/oodoroland/kriwheel_labs:sha-<commit>
server: ./deploy.sh sha-<commit> -> pulls the image, restarts, waits until healthy
visitors -> nginx (HTTPS, existing on the server) -> 127.0.0.1:3100 -> container
```

GitHub never connects to the server, and the server never holds the source code or build tools.
Every pull request is also checked (lint, types, tests) without publishing anything.

### One-time server setup

1. **Docker** with the Compose plugin.
2. **Files:** copy `deploy/compose.yaml` and `deploy/deploy.sh` to a folder such as `/opt/kriwheel`.
   Secrets (the email service key, once connected) go in `/opt/kriwheel/web.env`, one `NAME=value`
   per line, then `chmod 600 web.env`.
3. **Registry access:** the image is private. On GitHub create a classic personal access token with
   only the `read:packages` scope, then on the server: `docker login ghcr.io -u oodoroland`
   (paste the token as the password). The server can then pull images and do nothing else.
4. **nginx:** point DNS `A`/`AAAA` records for `kriwheel.com` and `www.kriwheel.com` at the server, then
   ```bash
   sudo certbot certonly --nginx -d kriwheel.com -d www.kriwheel.com
   sudo cp deploy/nginx/kriwheel.com.conf /etc/nginx/sites-available/
   sudo ln -s /etc/nginx/sites-available/kriwheel.com.conf /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
   The site listens on port 3100 on the server only. If another app already uses 3100, set
   `WEB_PORT=` in `/opt/kriwheel/.env` and change the `upstream` in the nginx file to match.

### Release

Merge to `main`. When the **Release** workflow finishes, its summary shows the command, e.g.:

```bash
cd /opt/kriwheel && ./deploy.sh sha-abc1234
```

**Rollback:** run `./deploy.sh` with the previous tag (the script prints it after each release).

### Useful commands (in /opt/kriwheel)

```bash
docker compose ps             # status: web should be "healthy"
docker compose logs -f web    # site logs (rotated, max 30 MB)
```

### What's in place

- **Container:** runs as a non-root user with a read-only filesystem, no Linux capabilities,
  memory and process limits, and is reachable only from the server itself (through nginx).
- **nginx:** HTTPS with HTTP/2; `www` and `http` redirect to `https://kriwheel.com`; request size
  capped at 1 MB; form submissions limited to 10 a minute per visitor; pages stream unbuffered.
- **App headers** (`next.config.ts`): HSTS, no framing by other sites, no MIME sniffing, a strict
  referrer policy and a permissions policy. Images and videos are cached by browsers for a week;
  scripts and styles are fingerprinted and cached permanently.
- **Releases:** each image carries its commit as the deployment ID, so a visitor whose tab is open
  during a release gets a full reload rather than errors.
- **Supply chain:** GitHub Actions are pinned to exact commits; the workflow only gets write access
  to packages in the publish job.
