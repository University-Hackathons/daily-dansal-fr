import { ActiveMission } from "@/components/volunteer/active-mission";

/** One accepted mission. The full collection flow comes in F08. */
export default async function ActiveMissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ActiveMission id={id} />;
}
