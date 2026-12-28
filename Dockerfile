FROM node:24-alpine

ENV UV_THREADPOOL_SIZE=8
ENV NODE_OPTIONS="--max-old-space-size=2048"

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY . .

RUN mkdir -p /app/data

EXPOSE 3001

CMD ["node", "src/index.mjs"]

