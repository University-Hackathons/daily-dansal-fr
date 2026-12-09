import { DonorRescueDetail } from "@/components/donor/rescue-detail";

/** One rescue, donor view. Data lives in the browser (localStorage), so this renders on the client. */
export default async function DonorRescuePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DonorRescueDetail id={id} />;
}
