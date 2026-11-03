# Static HTML pages styled by a Tailwind CSS build, served by unprivileged nginx.
# The old image ran `node src/index.mjs` (a console script); this one serves the site.

# ---- build: compile src/app.css into site/assets/app.css ------------------------
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY src ./src
COPY site ./site
RUN npm run build

# ---- runtime: nginx listens on 8080 as a non-root user ----------------------------
FROM nginxinc/nginx-unprivileged:1.29-alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/site /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/health || exit 1
CMD ["nginx", "-g", "daemon off;"]
