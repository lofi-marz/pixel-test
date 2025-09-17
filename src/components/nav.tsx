import { getCurrentUser } from "@/features/auth/api";
import { Button } from "./ui/button";
import { Dialog, DialogTrigger } from "./ui/dialog";
import Link from "next/link";

export async function Nav() {
  const user = await getCurrentUser();
  return (
    <nav className="bg-foreground text-background flex h-20 w-full items-center justify-between px-12">
      <p>Todo App</p>
      <div className="flex flex-row gap-4">
        {user ? (
          <Button asChild>
            <Link href="/tasks/admin">My Tasks</Link>
          </Button>
        ) : (
          <Button asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        )}
        <Button asChild>
          <Link href="/tasks">Public Tasks</Link>
        </Button>
      </div>
    </nav>
  );
}
