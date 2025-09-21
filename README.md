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

---

## Cómo ejecutar el proyecto con Docker

Si prefieres ejecutar la aplicación en un entorno contenedorizado con Docker, sigue estos pasos. Esto gestionará tanto la aplicación como la base de datos PostgreSQL automáticamente.

### Prerrequisitos

*   Asegúrate de tener [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y en ejecución en tu sistema.

### 1. Configurar la clave API (Opcional)

Si quieres usar las funciones de IA, asegúrate de que tu archivo `.env` contenga tu `GEMINI_API_KEY`, como se describe en la sección de ejecución local.

### 2. Levantar los servicios

Navega al directorio raíz del proyecto en tu terminal y ejecuta el siguiente comando:

```bash
docker-compose up --build
```

**¿Qué hace este comando?**
*   `docker-compose up`: Lee el archivo `docker-compose.yml`, crea y levanta los contenedores para la aplicación (`app`) y la base de datos (`db`).
*   `--build`: Le dice a Docker que reconstruya la imagen de la aplicación si ha habido algún cambio en el código (por ejemplo, en el `Dockerfile`). Es una buena práctica incluirlo, especialmente después de realizar cambios.

La primera vez que ejecutes este comando, Docker descargará la imagen de PostgreSQL y construirá la imagen de tu aplicación, lo que puede tardar unos minutos. Las siguientes veces será mucho más rápido.

Una vez que todo esté en marcha, la aplicación estará disponible en [http://localhost:9002](http://localhost:9002) y la base de datos PostgreSQL estará accesible en el puerto `5432`.

### Para detener los servicios

Para detener los contenedores, simplemente presiona `Ctrl + C` en la terminal donde se están ejecutando. Para eliminarlos completamente, puedes ejecutar:
```bash
docker-compose down
```

---

## Cómo desplegar la aplicación en un servidor web

Para que tu aplicación sea accesible públicamente en internet, necesitas desplegarla. La forma recomendada para este proyecto es usar **Firebase App Hosting**.

### Prerrequisitos para el despliegue

Asegúrate de tener las **Herramientas de Línea de Comandos de Firebase (CLI)**. Si no las tienes, instálalas globalmente con npm:

```bash
npm install -g firebase-tools
```

### Pasos para el Despliegue

1.  **Inicia sesión en Firebase:**
    En tu terminal, ejecuta este comando y sigue los pasos para iniciar sesión con tu cuenta de Google.
    ```bash
    firebase login
    ```

2.  **Construye la aplicación para producción:**
    Este comando optimiza y empaqueta tu aplicación para el mejor rendimiento.
    ```bash
    npm run build
    ```

3.  **Inicializa App Hosting en tu proyecto:**
    Navega a la raíz de tu proyecto en la terminal y ejecuta:
    ```bash
    firebase init apphosting
    ```
    La CLI te guiará para conectar tu directorio local a un proyecto de Firebase en la nube.

4.  **Despliega tu aplicación:**
    Finalmente, ejecuta este comando para subir y lanzar tu aplicación.
    ```bash
    firebase deploy
    ```

Una vez que el comando termine, te proporcionará una URL pública donde tu aplicación estará funcionando en vivo.

### Otras Opciones

Aunque Firebase App Hosting es lo recomendado, también puedes desplegar tu aplicación en otras plataformas populares que soportan Next.js, como [Vercel](https://vercel.com/) (los creadores de Next.js) o [Netlify](https://www.netlify.com/). El proceso es similar y suele estar muy bien documentado en sus sitios web.
