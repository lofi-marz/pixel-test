import { Button } from "./ui/button";
import { Dialog, DialogTrigger } from "./ui/dialog";

export function Nav() {
  return (
    <nav className="flex px-12 h-12 items-center justify-between w-full">
      <p>Todo App</p>
      <div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Log In</Button>
          </DialogTrigger>
        </Dialog>
      </div>
    </nav>
  );
}
