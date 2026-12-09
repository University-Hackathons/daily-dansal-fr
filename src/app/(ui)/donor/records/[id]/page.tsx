import { RecordDetail } from "@/components/donor/records/record-detail";

/** One Assurance Record, printable. */
export default async function DonorRecordPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RecordDetail id={id} />;
}
