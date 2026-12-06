FROM node:22-alpine
WORKDIR /app

# Salin package*.json dulu supaya layer npm install ter-cache
COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src

# Folder file unggahan; user "node" (non-root) harus boleh menulis ke sini
RUN mkdir -p /data/assets && chown -R node:node /data

ENV NODE_ENV=production
USER node
EXPOSE 3000

CMD ["node", "src/server.js"]