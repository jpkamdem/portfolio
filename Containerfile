FROM node:lts-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS web-base
WORKDIR /app
RUN apt-get update \
  && apt-get install -y ca-certificates \
  && rm -rf /var/lib/apt/lists/*

FROM web-base AS web-deps
COPY package*.json .
RUN npm ci

FROM web-base AS web-production-deps
COPY package*.json .
RUN npm ci --omit=dev

FROM web-base AS web-build
COPY --from=web-deps /app/node_modules ./node_modules/
COPY . .
RUN npm run build

FROM node:lts-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS angular-ssr
COPY --from=web-production-deps /app/node_modules ./node_modules
COPY --from=web-build /app/dist/web .
USER node
EXPOSE 4000
CMD [ "node", "./server/server.mjs" ]

FROM nginx:stable-alpine-slim@sha256:e9eaa7298465eab06d618c51556fdcf3fb5061f9ff40bd28ee898fbd7ee7f900 AS nginx
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=web-build /app/dist/*/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]