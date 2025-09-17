import { Tabs, TabsContent, TabsTrigger } from "@/components/ui/tabs";
import { Task, TaskStatusSlug } from "../types";
import { TaskList } from "./task-list";
import { PropsWithChildren } from "react";
import { TabsList } from "@radix-ui/react-tabs";
import { STATUS_SLUG_TASK_MAP, TASK_STATUS_SLUGS } from "../consts";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { taskStatusToLabel } from "../utils";
export function TasksTabs({
  defaultValue,
  value,
  children,
}: {
  defaultValue: TaskStatusSlug;
  value: TaskStatusSlug;
} & PropsWithChildren) {
  return (
    <Tabs defaultValue={defaultValue} value={value}>
      <TabsList>
        {TASK_STATUS_SLUGS.map((slug) => (
          <TabsTrigger asChild value="slug">
            <Button asChild>
              <Link href={`/tasks/${slug}`}>
                {taskStatusToLabel(STATUS_SLUG_TASK_MAP[slug])}
              </Link>
            </Button>
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}
export function TasksTabContent({
  title,
  value,
  tasks,
}: {
  title: string;
  value: string;
  tasks: Task[];
}) {
  return (
    <TabsContent value={value}>
      <TaskList />
    </TabsContent>
  );
}
