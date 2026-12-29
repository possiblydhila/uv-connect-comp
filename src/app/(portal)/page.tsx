import { HomeView } from "@/features/home/components/HomeView";
import { getPersona } from "@/lib/persona-server";

export default async function HomePage() {
  const persona = await getPersona();
  return <HomeView persona={persona} />;
}
