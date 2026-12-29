import type { AssistantMessage } from "./types";
import { matchResponse } from "./responses";

/**
 * The only place the UI talks to "the assistant". Swap the body for a real fetch
 * (e.g. POST /api/assistant) later; the components do not need to change.
 */
export async function askAssistant(text: string): Promise<AssistantMessage> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return matchResponse(text);
}
