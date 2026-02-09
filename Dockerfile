# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9.1.1 --activate

# Copy package files
COPY package.json pnpm-lock.yaml* package-lock.json* .npmrc ./

# Install dependencies
RUN pnpm install --frozen-lockfile || npm ci --legacy-peer-deps || npm install

# Copy source
COPY . .

# Build args for env
ARG NEXT_PUBLIC_APP_URL
ARG NEXTAUTH_URL
ARG NEXTAUTH_SECRET
ENV NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL:-http://localhost:3000}
ENV NEXTAUTH_URL=${NEXTAUTH_URL:-http://localhost:3000}
ENV NEXTAUTH_SECRET=${NEXTAUTH_SECRET:-secret}
ENV SKIP_ENV_VALIDATION=1

# Build
RUN pnpm run build || npm run build

# Production stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy all from builder (node_modules, .next, etc.)
COPY --from=builder /app/ ./

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["sh", "-c", "pnpm start || npm run start"]
