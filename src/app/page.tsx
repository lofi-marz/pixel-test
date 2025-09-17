import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { getCurrentUser } from "@/features/auth/api";
import { gqlFetch } from "@/features/graphql/api";
import { getPublicTasks } from "@/features/tasks/api";
import { TasksBoard } from "@/features/tasks/components/tasks-board";
import { UserTasksDisplay } from "@/features/tasks/components/user-tasks-display";
import { DEFAULT_TASKS_LIMIT } from "@/features/tasks/consts";
import { getPublicTasksQuery } from "@/features/tasks/graphql/queries/task";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const user = await getCurrentUser();
  return (
    <div className="flex h-[calc(100vh-80px)] w-full flex-col items-center justify-center py-12">
      <div className="-mt-40 grid gap-8">
        <Button size="lg">
          <Link href="/tasks">Public Tasks</Link>
        </Button>
        {user && (
          <Button size="lg">
            <Link href="/">Admin View</Link>
          </Button>
        )}
        <Button size="lg">
          <Link href="/login">Sign In</Link>
        </Button>
      </div>
    </div>
  );
}
