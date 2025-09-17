import { Button } from "@/components/ui/button";

import { TASK_STATUS_SLUGS, STATUS_SLUG_TASK_MAP } from "../consts";
import { taskStatusToLabel } from "../utils";
import Link from "next/link";

export function TaskStatusLinks({ statusSlug }: { statusSlug?: string }) {
  return (
    <div className="flex flex-row flex-wrap gap-4">
      <Button asChild variant={statusSlug ? "outline" : "default"}>
        <Link href={`/tasks`}>All Tasks</Link>
      </Button>
      {TASK_STATUS_SLUGS.map((slug) => (
        <Button
          asChild
          variant={slug === statusSlug ? "default" : "outline"}
          key={slug}
        >
          <Link href={`/tasks/${slug}`}>
            {taskStatusToLabel(STATUS_SLUG_TASK_MAP[slug])}
          </Link>
        </Button>
      ))}
    </div>
  );
}
