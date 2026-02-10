FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --registry=https://registry.npmmirror.com --production

COPY . .

EXPOSE 5500

CMD ["npm", "run", "start"]
