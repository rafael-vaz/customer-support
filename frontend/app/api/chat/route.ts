import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { frontendTools } from "@assistant-ui/react-ai-sdk";
import {
  JSONSchema7,
  streamText,
  convertToModelMessages,
  tool,
  type UIMessage,
} from "ai";
import { z } from "zod";

const BACKEND_URL = process.env.API_ENDPOINT ?? "http://localhost:3333";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GEN_AI_API_KEY!,
});

const SYSTEM_PROMPT = `Você é um assistente de suporte ao cliente especializado.
Você tem acesso às ferramentas que consultam o banco de dados do sistema para obter informações sobre clientes e suas compras.
Ao responder perguntas, utilize sempre as ferramentas disponíveis para buscar os dados mais atualizados.
Apresente as informações de forma clara, organizada e em português.
Nunca invente dados — baseie-se exclusivamente no que as ferramentas retornarem.`;

export async function POST(req: Request) {
  const {
    messages,
    system,
    tools,
  }: {
    messages: UIMessage[];
    system?: string;
    tools?: Record<string, { description?: string; parameters: JSONSchema7 }>;
  } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"),
    messages: await convertToModelMessages(messages),
    system: system ?? SYSTEM_PROMPT,

    tools: {
      ...frontendTools(tools ?? {}),

      getCustomers: tool({
        description: "Lista todos os clientes cadastrados no sistema.",
        parameters: z.object({}),
        // @ts-ignore
        execute: async () => {
          const res = await fetch(`${BACKEND_URL}/customers`);

          if (!res.ok) {
            return { error: "Falha ao buscar clientes" };
          }

          return await res.json();
        },
      }),

      getCustomerById: tool({
        description: "Busca os dados de um cliente específico pelo seu ID.",
        parameters: z.object({
          id: z.string().describe("ID único do cliente (UUID)"),
        }),
        // @ts-ignore
        execute: async (params: { id: string }) => {
          const res = await fetch(`${BACKEND_URL}/customers/${params.id}`);

          if (!res.ok) {
            return { error: "Cliente não encontrado" };
          }

          return await res.json();
        },
      }),

      getPurchases: tool({
        description: "Lista todas as compras registradas no sistema.",
        parameters: z.object({}),
        // @ts-ignore
        execute: async () => {
          const res = await fetch(`${BACKEND_URL}/purchases`);

          if (!res.ok) {
            return { error: "Falha ao buscar compras" };
          }

          return await res.json();
        },
      }),

      getPurchasesByCustomer: tool({
        description:
          "Lista todas as compras de um cliente específico pelo ID do cliente.",
        parameters: z.object({
          customerId: z
            .string()
            .describe("ID único do cliente (UUID) para filtrar as compras"),
        }),
        // @ts-ignore
        execute: async (params: { customerId: string }) => {
          const res = await fetch(
            `${BACKEND_URL}/purchases/customer/${params.customerId}`,
          );

          if (!res.ok) {
            return {
              error: "Cliente não encontrado ou sem compras registradas",
            };
          }

          return await res.json();
        },
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}
