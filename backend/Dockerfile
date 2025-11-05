FROM node:20-alpine

WORKDIR /usr/src/app

# copia o package.json para instalar deps antes de copiar todo o código
COPY package*.json ./

# instala dependências 
RUN npm ci --only=production

# copia o restante do código
COPY . .

EXPOSE 4000

# roda a aplicação
CMD ["node", "index.js"]