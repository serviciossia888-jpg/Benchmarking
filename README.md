# Mojo Quantitative Benchmarking Framework

Un arnés de evaluación cuantitativa, simulador interactivo y entorno de perfilado de rendimiento AOT (Ahead-Of-Time) optimizado con LLVM para algoritmos fundamentales de **SICP** (Structure and Interpretation of Computer Programs) y **CLRS** (Introduction to Algorithms).

---

## 🌐 Despliegue en GitHub Pages (Paso a Paso)

Este repositorio incluye la configuración con `base: './'` en `vite.config.ts` y un workflow de GitHub Actions en `.github/workflows/deploy.yml` que automatiza el despliegue estático en GitHub Pages:

### Cómo Activar GitHub Pages en tu Repositorio:
1. Ve a tu repositorio en GitHub: `https://github.com/serviciossia888-jpg/Benchmarking`
2. Haz clic en **Settings** (Configuración) > **Pages** en el menú lateral izquierdo.
3. En la sección **Build and deployment** (Origen de compilación):
   - **Source**: Selecciona **GitHub Actions** (en lugar de "Deploy from a branch").
4. Guarda los cambios.
5. Al hacer `git push origin main`, el flujo de trabajo de GitHub Actions compilará automáticamente el proyecto y lo publicará en `https://serviciossia888-jpg.github.io/Benchmarking/`.

---

## 🔒 Protección y Seguridad de la Clave de API (Google Gemini API Key)

Esta aplicación implementa la **arquitectura recomendada full-stack (Servidor + Cliente)** para garantizar la seguridad total de la clave de API:

1. **Proxy Server-Side (`/api/ai/advisor`)**: Las llamadas a la API de Google Gemini (`@google/genai`) se realizan **exclusivamente desde el servidor Node/Express (`server.ts`)**.
2. **Sin Exposición en el Navegador**: La clave `GEMINI_API_KEY` se lee únicamente a través de `process.env.GEMINI_API_KEY` en el backend. **Nunca se expone ni se compila en el bundle JavaScript del cliente (React/Vite)**.
3. **Resguardo de Variables de Entorno**: El archivo `.env` está catalogado en `.gitignore` para evitar su publicación accidental en git/GitHub.
4. **Fallback Seguro**: Si no se proporciona una clave `GEMINI_API_KEY`, el servidor responde con recomendaciones predeterminadas basadas en reglas de optimización de Mojo sin fallar ni exponer errores del sistema.

---

## 🚀 Guía de Instalación y Ejecución Local

### Prerrequisitos
- **Node.js**: v18.0.0 o superior
- **npm**: v9.0.0 o superior

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/nombre-del-repositorio.git
cd nombre-del-repositorio
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Copia el archivo de ejemplo `.env.example` a `.env`:
```bash
cp .env.example .env
```

Edita `.env` para incluir tu clave de API de Google AI Studio:
```env
GEMINI_API_KEY="tu_clave_api_aqui"
PORT=3000
```
> *(Consigue tu API key de forma gratuita en [Google AI Studio](https://aistudio.google.com/))*

### 4. Modo de Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:3000`.

### 5. Compilación y Producción
Para construir el bundle optimizado del cliente y servidor:
```bash
npm run build
npm start
```

---

## 📦 Publicación en GitHub

1. Inicializa el repositorio git (si aún no lo está):
   ```bash
   git init
   ```
2. Añade los cambios e ignora los archivos sensibles (verificado automáticamente por `.gitignore`):
   ```bash
   git add .
   git commit -m "Initial commit - Mojo Quantitative Benchmarking Framework"
   ```
3. Conecta tu repositorio remoto de GitHub y sube los cambios:
   ```bash
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

---

## ☁️ Despliegue en la Nube (Cloud Run, Render, Vercel, Railway)

Al desplegar en un proveedor de hosting:
- Configura la variable de entorno `GEMINI_API_KEY` en el panel de control de tu proveedor de nube (Secrets Manager / Environment Variables).
- El comando de compilación es: `npm run build`
- El comando de inicio es: `npm start`

---

## 📄 Licencia
MIT License
