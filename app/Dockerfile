FROM node:18-alpine

# Establecer el directorio de trabajo
WORKDIR /app

# Instalar dependencias primero para aprovechar la caché de Docker
COPY package*.json ./
RUN npm install

# Copiar el resto de los archivos de la aplicación
COPY . .

# Generar el cliente de Prisma
RUN npx prisma generate

# Hacer el entrypoint script ejecutable
RUN chmod +x ./entrypoint.sh

# Exponer el puerto que usa la aplicación Next.js
EXPOSE 9002

# Exponer el puerto del inspector de Node.js
EXPOSE 9229

# Comando por defecto para ejecutar la aplicación
CMD ["npm", "run", "dev"]
