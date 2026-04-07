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

## Despliegue en GitHub Pages (github.io)

Este repositorio ya incluye un workflow en `.github/workflows/deploy-github-pages.yml` para publicar automáticamente en GitHub Pages cuando hagas push a `main`.

### Pasos de configuración (una sola vez)

1. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como source.
2. (Opcional pero recomendado) Crea el secreto `GEMINI_API_KEY` en **Settings → Secrets and variables → Actions** para que la parte de IA pueda compilarse correctamente.
3. Haz push a `main`.

### URL final

Tu sitio quedará publicado en:

`https://<tu-usuario>.github.io/<nombre-del-repo>/`

> Nota: la configuración de build para GitHub Pages activa automáticamente `output: 'export'`, `basePath`, `assetPrefix` y `trailingSlash` mediante variables de entorno del workflow.
