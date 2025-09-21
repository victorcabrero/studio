#!/bin/sh

# Espera a que la base de datos esté lista
# (Opcional, pero recomendado si healthcheck no es suficiente)
echo "Waiting for PostgreSQL to start..."
while ! nc -z db 5432; do
  sleep 1
done
echo "PostgreSQL started"

# Ejecuta las migraciones de Prisma
echo "Running Prisma migrations..."
npx prisma migrate dev --name init

# Inicia la aplicación
echo "Starting Next.js app..."
npm run dev
