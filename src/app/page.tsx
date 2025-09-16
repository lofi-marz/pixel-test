import { Card, CardHeader } from "@/components/ui/card";
import { gqlFetch } from "@/features/graphql/api";
import { getPublicTasks } from "@/features/tasks/api";
import { TasksDisplay } from "@/features/tasks/components/tasks-display";
import { getPublicTasksQuery } from "@/features/tasks/graphql/queries/task";
import Image from "next/image";

export default async function Home() {
  const res = await getPublicTasks({ offset: 0, limit: 20 });
  if (!res.success) {
    return <div>Error: {res.error}</div>;
  }
  const tasks = res.data;
  return (
    <div className="font-sans">
      <TasksDisplay tasks={tasks} />
    </div>
  );
}
