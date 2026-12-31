FROM node:22-slim
WORKDIR /app
COPY . .
ENV PORT=10000
EXPOSE 10000
CMD ["node", "server.mjs"]
