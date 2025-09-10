# Gestor de Flota de Drones

Esta es una aplicación de Next.js creada con Firebase Studio para gestionar una flota de drones.

## Cómo ejecutar el proyecto localmente

Sigue estos pasos para poner en marcha el proyecto en tu ordenador.

### Prerrequisitos

Asegúrate de tener [Node.js](https://nodejs.org/) (versión 18 o superior) instalado en tu sistema. `npm` (Node Package Manager) se instala automáticamente con Node.js.

### 1. Instalar Dependencias

Navega al directorio raíz del proyecto en tu terminal y ejecuta el siguiente comando para instalar todas las librerías y paquetes necesarios:

```bash
npm install
```

### 2. Configurar Variables de Entorno

Para que las funcionalidades de Inteligencia Artificial (como la Evaluación de Riesgos) funcionen, necesitas una clave API de Google AI.

1.  Crea un nuevo archivo en la raíz del proyecto llamado `.env`.
2.  Copia el contenido del archivo `.env.example` en tu nuevo archivo `.env`.
3.  Obtén una clave API de Google AI Studio en [makersuite.google.com](https://makersuite.google.com/) y pega tu clave en el archivo `.env`:

```
GEMINI_API_KEY=TU_CLAVE_API_AQUÍ
```

### 3. Ejecutar la Aplicación

Este proyecto tiene dos partes que deben ejecutarse simultáneamente en dos terminales separadas: la aplicación Next.js y el servidor de desarrollo de Genkit para la IA.

**En tu primera terminal, inicia la aplicación Next.js:**

```bash
npm run dev
```

Esto iniciará el servidor de desarrollo web. Podrás ver tu aplicación abriendo [http://localhost:9002](http://localhost:9002) en tu navegador.

**En tu segunda terminal, inicia el servidor de Genkit:**

```bash
npm run genkit:dev
```

Esto iniciará el servidor que gestiona los flujos de IA.

¡Y eso es todo! Con ambos servidores en funcionamiento, la aplicación será completamente funcional en tu entorno local.
