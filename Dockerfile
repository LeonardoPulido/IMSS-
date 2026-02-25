FROM node:20-alpine

WORKDIR /app

# Copiar solo los archivos necesarios para instalar dependencias
COPY package*.json ./
COPY nuxt.config.* ./
COPY tsconfig.json ./

# Limpiar cache y instalar dependencias
RUN npm ci --prefer-offline --no-audit

# Copiar el resto del codigo
COPY . .

# Build de la aplicación
RUN npm run build

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]