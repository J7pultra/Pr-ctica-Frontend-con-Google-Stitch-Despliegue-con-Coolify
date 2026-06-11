import fs from 'fs';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

const doc = new Document({
  sections: [
    {
      children: [
        new Paragraph({
          text: "Informe Técnico: Práctica de Frontend con Google Stitch + Coolify",
          heading: HeadingLevel.TITLE,
        }),
        new Paragraph({
          children: [new TextRun({ text: "Nombre del Alumno: ", bold: true }), new TextRun("[Ingresa tu nombre aquí]")],
        }),
        new Paragraph({
          children: [new TextRun({ text: "Fecha: ", bold: true }), new TextRun(new Date().toLocaleDateString())],
        }),
        new Paragraph({ text: "" }),
        
        new Paragraph({
          text: "1. Diseños de Google Stitch",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          text: "A continuación, se presentan las capturas de pantalla de las interfaces generadas usando Google Stitch, junto con los prompts correspondientes:",
        }),
        new Paragraph({
          children: [new TextRun({ text: "Landing Page:", bold: true })],
        }),
        new Paragraph({ text: "Prompt utilizado: [Pega aquí el prompt que usaste]" }),
        new Paragraph({ text: "[Pega la captura de pantalla de la Landing Page aquí]" }),
        new Paragraph({ text: "" }),
        
        new Paragraph({
          children: [new TextRun({ text: "Pantalla de Login:", bold: true })],
        }),
        new Paragraph({ text: "Prompt utilizado: [Pega aquí el prompt que usaste]" }),
        new Paragraph({ text: "[Pega la captura de pantalla del Login aquí]" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [new TextRun({ text: "Pantalla del Dashboard:", bold: true })],
        }),
        new Paragraph({ text: "Prompt utilizado: [Pega aquí el prompt que usaste]" }),
        new Paragraph({ text: "[Pega la captura de pantalla del Dashboard aquí]" }),
        new Paragraph({ text: "" }),
        
        new Paragraph({
          children: [new TextRun({ text: "Pantalla de Gestión de Productos:", bold: true })],
        }),
        new Paragraph({ text: "Prompt utilizado: [Pega aquí el prompt que usaste]" }),
        new Paragraph({ text: "[Pega la captura de pantalla de Gestión de Productos aquí]" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [new TextRun({ text: "Otras Pantallas:", bold: true })],
        }),
        new Paragraph({ text: "[Pega capturas y prompts de Categorías, Clientes y Ventas si aplica]" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          text: "2. Integración en React (frontend-app/)",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          text: "Se implementó el frontend utilizando React, react-router-dom y axios. Se protegió la ruta /admin validando el token JWT. A continuación se evidencian las rutas configuradas y componentes:",
        }),
        new Paragraph({ text: "- Rutas protegidas configuradas." }),
        new Paragraph({ text: "- CRUD de productos conectado a la API de backend." }),
        new Paragraph({ text: "- Pantallas renderizadas exitosamente localmente (bun run dev / npm run dev)." }),
        new Paragraph({ text: "[Pega capturas de la aplicación React corriendo localmente aquí]" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          text: "3. Despliegue con Coolify",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          text: "Se generó y configuró un entorno de despliegue usando el docker-compose.yml, configurando las variables de entorno adecuadamente para la base de datos PostgreSQL, el Backend y el Frontend. El frontend fue expuesto a través del puerto 80 con un dominio público.",
        }),
        new Paragraph({
          children: [new TextRun({ text: "URL Pública de Coolify:", bold: true })],
        }),
        new Paragraph({ text: "[Pega la URL de tu frontend desplegado aquí]" }),
        new Paragraph({ text: "" }),
        new Paragraph({ text: "[Pega capturas del panel de Coolify con los servicios activos aquí]" }),
        new Paragraph({ text: "" }),
        new Paragraph({ text: "[Pega captura de la Landing Page o Dashboard en producción aquí]" }),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  if (!fs.existsSync("../docs-practica")) {
    fs.mkdirSync("../docs-practica", { recursive: true });
  }
  fs.writeFileSync("../docs-practica/Informe_Tecnico.docx", buffer);
  console.log("Documento Word generado en docs-practica/Informe_Tecnico.docx");
});
