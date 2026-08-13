# Dev-mode image: runs the Vite dev server, not a production build. The web
# app has no "done when" criteria around a production artifact yet, so this
# stays a single stage — revisit (multi-stage build + static serve) when
# there's an actual reason to ship it that way.
FROM node:22-alpine
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
RUN npm ci
COPY apps/web apps/web

WORKDIR /repo/apps/web
EXPOSE 5173
CMD ["npm", "run", "dev"]
