# syntax=docker/dockerfile:1

ARG NODE_VERSION=24-alpine

# ---------- Base ----------
FROM node:${NODE_VERSION} AS base
WORKDIR /app
RUN apk add --no-cache python3 make g++

# ---------- Build ----------
FROM base AS build
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
RUN npm run build

# ---------- Prod deps ----------
FROM base AS deps
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# ---------- Runtime ----------
FROM node:${NODE_VERSION} AS runtime
WORKDIR /app
ENV NODE_ENV=production

# tini = proper PID 1 so SIGTERM reaches Node (graceful shutdown)
RUN apk add --no-cache tini

COPY --from=deps  --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./

USER node
EXPOSE 3000

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/main.js"]