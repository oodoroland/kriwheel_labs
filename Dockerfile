# Production image for kriwheel.com: Next.js standalone server on Node 24.
# Build:  docker build --build-arg DEPLOYMENT_ID=$(git rev-parse --short HEAD) -t kriwheel-web .
# Built and published by .github/workflows/release.yml; the server runs it with deploy/compose.yaml.

FROM node:24-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

FROM base AS deps
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS build
RUN corepack enable
ARG DEPLOYMENT_ID=""
ENV NEXT_DEPLOYMENT_ID=$DEPLOYMENT_ID
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

FROM base AS runner
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
# Optimised images are cached here; compose mounts a volume so restarts don't redo the work.
RUN mkdir -p .next/cache && chown node:node .next/cache
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then((r)=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
