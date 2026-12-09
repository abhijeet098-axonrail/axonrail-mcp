FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

ENV AXONRAIL_API_KEY="axr_test_demo"

CMD ["node", "index.js"]
