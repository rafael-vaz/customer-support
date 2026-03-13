import { Assistant } from "./assistant";

export const metadata = {
  title: "Chat - Suporte ao Cliente",
  description:
    "Converse com nosso assistente virtual para tirar dúvidas, resolver problemas e acompanhar suas solicitações de forma rápida e eficiente. Atendimento personalizado para clientes.",
};

export default function Home() {
  return <Assistant />;
}
