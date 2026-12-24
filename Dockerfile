FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev --ignore-scripts

COPY index.js LICENSE README.md SECURITY.md ./

USER node

CMD ["node", "index.js"]
