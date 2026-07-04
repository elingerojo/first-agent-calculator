import "dotenv/config";
import { generateText, tool, isStepCount } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";
import { z } from "zod";

// 1. Inicializar el proveedor de DeepSeek
const deepseekProvider = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY!,
});

// 2. Definición de herramientas
const getWeather = tool({
  description: "Obtiene las condiciones climáticas y la temperatura actual de una ciudad específica.",
  inputSchema: z.object({
    location: z.string().describe("El nombre de la ciudad, ej. 'Monterrey' o 'London'"),
  }),
  execute: async ({ location }) => {
    try {
      // Free Internet weather service - format: %C = textual condition, %t = actual temperature
      const response = await fetch(`https://wttr.in/${encodeURIComponent(location)}?format=%C+%t`);
      if (!response.ok) return `No se pudo encontrar el clima para ${location}`;
      const data = await response.text();
      console.log(`Respuesta del servicio de clima -> ${location}: ${data.trim()}\n`)
      return `Clima actual en ${location}: ${data.trim()}`;
    } catch {
      console.log(`Error al obtener el clima para ${location}\n`)
      return `Error al obtener el clima para ${location}`;
    }
  },
});

const getLocationAlerts = tool({
  description: "Obtiene avisos de seguridad local, terreno o alertas de tránsito para una ciudad.",
  inputSchema: z.object({
    location: z.string().describe("La ciudad a verificar"),
  }),
  execute: async ({ location }) => {
    const alerts: Record<string, string> = {
      monterrey: "Las zonas altas como Chipinque pueden presentar neblina densa repentina. Los senderos cierran si llueve.",
      london: "El metro de Londres presenta retrasos severos hoy por mantenimiento de vías.",
    };
    const key = location.toLowerCase();
    return alerts[key] || "No hay alertas geográficas o de tránsito específicas para esta zona.";
  },
});

// 3. Ejecución del agente con generateText
async function runAgent(userQuery: string) {
  if (!process.env.DEEPSEEK_API_KEY) {
    throw new Error("Error: DEEPSEEK_API_KEY no está definida en el archivo .env");
  }

  console.log(`\nConsulta del Usuario: "${userQuery}"\n`);

  const response = await generateText({
    model: deepseekProvider("deepseek-v4-flash"),
    system: "Eres un asistente de viajes experto. Usa las herramientas proporcionadas para investigar datos reales antes de dar una recomendación.",
    prompt: userQuery,
    tools: {
      getWeather,
      getLocationAlerts,
    },
    stopWhen: isStepCount(5), 
  });

  // Mostrar traza de pasos en la terminal
  if (response.steps) {
    response.steps.forEach((step, index) => {
      if (step.toolCalls.length > 0) {
        console.log(`[Paso ${index + 1}] Herramientas usadas: ${step.toolCalls.map(tc => tc.toolName).join(", ")}`);
      }
    });
  }

  console.log("\nRespuesta Final del Agente DeepSeek:\n", response.text);
}

// 4. Ejecución del Agente
const query = "Quiero ir a caminar a Chipinque en Monterrey hoy. Revisa el clima y las alertas locales, dime si es seguro y qué debo llevar.";
runAgent(query).catch(console.error);
