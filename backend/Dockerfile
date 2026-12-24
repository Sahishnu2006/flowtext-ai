FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY src ./src
RUN mkdir -p storage && chown -R node:node /app
USER node
EXPOSE 8787
CMD ["npm", "start"]
