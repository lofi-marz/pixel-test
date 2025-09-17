"use client";
import { groupBy } from "@/utils/array";
import { Task } from "../types";
import { TaskList, TaskListItem } from "./task-list";
import { EnumTaskStatus } from "@/gql/graphql";
import { taskStatusToLabel } from "../utils";
import { TASKS_STATUSES } from "../consts";
import { Button } from "@/components/ui/button";
import { useState } from "react";

/**
 * Displays a board of tasks grouped by their status, with the ability to sort the status columns.
 */
export function TasksBoard({ tasks }: { tasks: Task[] }) {
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const groupedTasks = groupBy(
    tasks,
    (task) => task.status ?? ("UNKNOWN" as const),
  );

  const allColumns = TASKS_STATUSES.toSorted((a, b) => {
    if (sortDirection === "asc") return a.localeCompare(b);
    return b.localeCompare(a);
  }).map((name) => [name, groupedTasks[name] || []] as const);
  return (
    <div>
      <Button
        onClick={() =>
          sortDirection === "asc"
            ? setSortDirection("desc")
            : setSortDirection("asc")
        }
      >
        Sort Status {sortDirection === "asc" ? "Descending" : "Ascending"}
      </Button>
      <div className="flex min-h-96 grid-cols-4 flex-col lg:grid">
        {allColumns.map(([status, tasks]) => (
          <div key={status} className="flex flex-col gap-4 p-4">
            <h2>{taskStatusToLabel(status)}</h2>
            <TaskList key={status}>
              {tasks.length === 0 ? (
                <div>No tasks</div>
              ) : (
                tasks.map((t) => <TaskListItem key={t.id} task={t} />)
              )}
            </TaskList>
          </div>
        ))}
      </div>
    </div>
  );
}
