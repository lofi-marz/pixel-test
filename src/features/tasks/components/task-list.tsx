import { PropsWithChildren } from "react";
import { Task } from "../types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export function TaskList({ children }: PropsWithChildren) {
  return <ul className="flex flex-col gap-2">{children}</ul>;
}

export function TaskListItem({ task }: { task: Task }) {
  return (
    <li>
      <Card>
        <CardHeader>
          <CardTitle>{task.title}</CardTitle>
        </CardHeader>
      </Card>
    </li>
  );
}
