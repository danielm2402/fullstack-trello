FROM node:20-alpine AS builder

WORKDIR /app
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm install
COPY . .
RUN pnpm tsc


FROM node:20-alpine AS production

WORKDIR /app
RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod


COPY entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh

COPY --from=builder /app/dist ./dist

EXPOSE 3001

ENTRYPOINT ["./entrypoint.sh"]
CMD ["node", "dist/index.js"]
