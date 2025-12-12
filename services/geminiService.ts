import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateProjectEmail = async (project: Project, type: 'quotation' | 'followup' | 'welcome'): Promise<string> => {
  if (!apiKey) {
    return "API Key no configurada. Por favor configura la API Key de Gemini para usar esta función.";
  }

  const model = "gemini-2.5-flash";
  let prompt = "";

  const baseContext = `
    Actúa como un gestor de proyectos profesional de una empresa de construcción de stands llamada "LOC".
    Detalles del proyecto:
    - Cliente: ${project.clientName}
    - Feria: ${project.eventName}
    - Ciudad: ${project.city}
    - Tipo de Stand: ${project.standType} (${project.standSize} m2)
    - Fechas: ${project.startDate} a ${project.endDate}
  `;

  if (type === 'quotation') {
    prompt = `
      ${baseContext}
      Redacta un correo electrónico formal y persuasivo para enviar el presupuesto inicial al cliente. 
      Indica que se adjunta la propuesta de diseño y el desglose económico (menciona un presupuesto aproximado de ${project.budget}€ si es relevante).
      El tono debe ser profesional, elegante y enfocado en el diseño y calidad.
    `;
  } else if (type === 'followup') {
    prompt = `
      ${baseContext}
      Redacta un correo de seguimiento amable para preguntar al cliente si ha tenido tiempo de revisar la propuesta enviada anteriormente.
      Ofrece disponibilidad para una reunión o llamada para ajustar detalles.
    `;
  } else if (type === 'welcome') {
    prompt = `
      ${baseContext}
      Redacta un correo de confirmación y bienvenida tras la aceptación del presupuesto. 
      Confirma que el proyecto pasa a fase de Producción y menciona la fecha de montaje (${project.assemblyDate}).
      Agradece la confianza.
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "No se pudo generar el contenido.";
  } catch (error) {
    console.error("Error generating email:", error);
    return "Hubo un error al conectar con Gemini. Por favor intenta más tarde.";
  }
};

export const analyzeProjectRisks = async (project: Project): Promise<string> => {
    if (!apiKey) return "API Key faltante.";

    const prompt = `
      Analiza los siguientes datos de un proyecto de construcción de stand y lista 3 posibles riesgos logísticos o técnicos breves, y 3 sugerencias para mitigarlos.
      
      Datos:
      - Feria: ${project.eventName} en ${project.city}
      - Fechas: ${project.startDate} (Inicio evento), ${project.assemblyDate} (Inicio montaje)
      - Tipo: ${project.standType} de ${project.standSize}m2
      - Presupuesto: ${project.budget}€
      
      Formato de respuesta: Markdown, usa viñetas. Sé conciso.
    `;

    try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });
        return response.text || "No se pudo realizar el análisis.";
      } catch (error) {
        console.error("Error analyzing risks:", error);
        return "Error al analizar riesgos.";
      }
}