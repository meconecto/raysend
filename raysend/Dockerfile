# Imagen de RaySend: el sitio, sin el cliente de linea de comandos que incluye
# el Dockerfile original. Mantener las versiones iguales a las de ese archivo.
ARG NODE_VERSION=26.13.1
ARG PNPM_VERSION=10.28.0

FROM node:${NODE_VERSION}-alpine AS builder
ARG PNPM_VERSION
RUN npm install -g pnpm@${PNPM_VERSION}
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# De ahi salen la tira de herramientas y el contador de usos.
ARG VITE_PORTAL_URL=https://apps.meconecto.net
ENV VITE_PORTAL_URL=$VITE_PORTAL_URL
RUN pnpm build

FROM node:${NODE_VERSION}-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=builder /app/.output ./.output
USER node
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
