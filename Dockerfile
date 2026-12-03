FROM node:24-alpine

WORKDIR /app
COPY . .

RUN mkdir -p /app/data

EXPOSE 3001

CMD ["node", "src/index.mjs"]

