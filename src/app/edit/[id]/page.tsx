
import PollEditor from "@/components/PollEditor";

export default function EditPage({
  params,
}: {
  params: { id: string };
}) {
  return <PollEditor pollId={params.id} />;
}
