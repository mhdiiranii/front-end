export default function TopicTag({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full bg-[#E9E5DC] px-3 py-1 text-xs font-medium text-head">
      {label}
    </span>
  );
}
