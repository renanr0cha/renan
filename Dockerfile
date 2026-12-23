FROM node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# The address the site will have. Used in canonical links, the sitemap and link previews.
ARG SITE_URL=https://renan.northedge.app
ENV SITE_URL=$SITE_URL ASTRO_TELEMETRY_DISABLED=1
RUN npm run build && npm test

FROM nginxinc/nginx-unprivileged:1.31.7-alpine
USER root
RUN apk upgrade --no-cache
COPY hosting/nginx.conf /etc/nginx/conf.d/default.conf
COPY hosting/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /site/dist /usr/share/nginx/html
USER 101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
