import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-stone bg-white px-6 py-10 text-center">
      <h3 className="head-3 mb-3">{title}</h3>
      <p className="paragraph mb-6">{description}</p>
      {action}
    </div>
  );
}
