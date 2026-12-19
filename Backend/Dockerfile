FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

ENV NODE_ENV=production
RUN npm ci --omit=dev && mkdir -p uploads && chown node:node uploads

COPY . .

EXPOSE 5000

USER node
CMD ["node", "server.js"]
