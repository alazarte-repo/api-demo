# Etapa 1: Preparacion de la aplicacion
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev && mkdir -p node_modules

# Etapa 2: Imagen productiva vulnerable para la prueba
FROM node:14-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

RUN npm install --global npm@11.18.0

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package*.json ./
COPY src/ ./src/

EXPOSE 3000

CMD ["npm", "start"]
