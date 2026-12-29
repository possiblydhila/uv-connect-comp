import type { Metadata } from "next";
import { AssistantView } from "@/features/assistant/components/AssistantView";
import { getPersona } from "@/lib/persona-server";

export const metadata: Metadata = { title: "UV Assistant · UV Connect" };

export default async function AssistantPage({ searchParams }: PageProps<"/assistant">) {
  const persona = await getPersona();
  const { q } = await searchParams;
  const question = typeof q === "string" && q.trim() ? q.trim().slice(0, 300) : undefined;

  return <AssistantView key={`${persona}:${question ?? ""}`} persona={persona} initialQuestion={question} />;
}
