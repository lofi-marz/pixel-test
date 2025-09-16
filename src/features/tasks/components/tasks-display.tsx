import { groupBy } from "@/utils/array";
import { Task } from "../types";
import { TaskList, TaskListItem } from "./task-list";
import { EnumTaskStatus } from "@/gql/graphql";
import { taskStatusToLabel } from "../utils";

export function TasksDisplay({ tasks }: { tasks: Task[] }) {
  const groupedTasks = groupBy(
    tasks,
    (task) => task.status ?? ("UNKNOWN" as const),
  );

  const allColumnNames = [
    "UNKNOWN",
    "NEW",
    "OFFER_ACCEPTED",
    "COMPLETED",
  ] as const;
  const allColumns = allColumnNames.map(
    (name) => [name, groupedTasks[name] || []] as const,
  );
  return (
    <div className="grid min-h-96 grid-cols-4">
      {allColumns.map(([status, tasks]) => (
        <div key={status} className="p-4">
          <h2>{taskStatusToLabel(status)}</h2>
          <TaskList key={status}>
            {tasks.map((t) => (
              <TaskListItem key={t.id} task={t} />
            ))}
          </TaskList>
        </div>
      ))}
    </div>
  );
}
