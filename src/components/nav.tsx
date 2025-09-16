import { getCurrentUser } from "@/features/auth/api";
import { Button } from "./ui/button";
import { Dialog, DialogTrigger } from "./ui/dialog";

export async function Nav() {
  const user = await getCurrentUser();
  return (
    <nav className="flex h-12 w-full items-center justify-between px-12">
      <p>Todo App</p>
      <div>
        <Dialog>
          <DialogTrigger asChild>
            <Button></Button>
          </DialogTrigger>
        </Dialog>
      </div>
    </nav>
  );
}
