# Inventory Master - Herramientas (Frontend SaaS)

Este es el repositorio completo de la práctica de Frontend con Google Stitch + Integración de React y Axios. El diseño simula el panel administrativo (Dashboard SaaS) para el sistema Inventory Master.

## Requisitos Previos
- Node.js (v18+)
- npm o bun

## Instrucciones para correr localmente

El proyecto cuenta con un entorno Docker completo, pero si deseas correr únicamente el frontend localmente (en modo desarrollo), sigue estos pasos:

1. Clona el repositorio e ingresa a la carpeta del frontend:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd inventory-master-herramientas/frontend-app
   ```

2. Instala las dependencias:
   ```bash
   npm install
   # o si usas bun: bun install
   ```

3. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   # o si usas bun: bun run dev
   ```

4. Abre tu navegador en `http://localhost:5173`. 
> **Nota:** El frontend asume que el backend está corriendo. Si necesitas levantar el backend y base de datos, ejecuta `docker-compose up -d` desde la raíz del proyecto.

## Informe y Entregables
El documento con las capturas de Google Stitch, el código y las evidencias de funcionamiento se encuentra dentro de la carpeta `docs-practica/Informe_Tecnico.docx`.
