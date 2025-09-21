# Etapa 1: Construcción
# Usamos la imagen oficial de Node.js como base.
# La versión '20-alpine' es ligera y recomendada.
FROM node:20-alpine AS builder

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos los archivos de gestión de dependencias
COPY package.json ./
COPY package-lock.json ./

# Instalamos las dependencias del proyecto
RUN npm install

# Copiamos el resto de los archivos de la aplicación
COPY . .

# Construimos la aplicación para producción
RUN npm run build

# Etapa 2: Producción
# Usamos una imagen base más pequeña para la producción
FROM node:20-alpine AS runner

WORKDIR /app

# Creamos un usuario no-root para mejorar la seguridad
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Copiamos solo los artefactos necesarios desde la etapa de construcción
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts

# Cambiamos la propiedad de los archivos al usuario no-root
USER nextjs

# Exponemos el puerto en el que se ejecutará la aplicación Next.js
EXPOSE 9002

# El comando para iniciar la aplicación en modo producción
CMD ["npm", "start", "--", "-p", "9002"]
