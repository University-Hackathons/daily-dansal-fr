import { ImpactCardView } from "@/components/impact/impact-card-view";

/** The donor's Impact card for one host-confirmed rescue. Renders on the client (localStorage). */
export default async function DonorImpactCardPage({ params }: { params: Promise<{ rescueId: string }> }) {
  const { rescueId } = await params;
  return <ImpactCardView id={rescueId} />;
}
