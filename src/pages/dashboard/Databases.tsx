import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DatabaseIcon } from "@/components/dashboard/DatabaseIcon";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { useDashboardContext } from "@/hooks/dashboard/useDashboardContext";

const fields = [
  ["name", "Connection name", "text"],
  ["host", "Host", "text"],
  ["port", "Port", "number"],
  ["database", "Database", "text"],
  ["username", "Username", "text"],
  ["password", "Password", "password"],
];

export default function Databases() {
  const { dbs, setDbs } = useDashboardContext();
  const [open, setOpen] = useState(false);
  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k));
    setDbs([
      ...dbs,
      {
        id: String(Date.now()),
        name: get("name"),
        type: get("type"),
        host: `${get("host")}:${get("port")}`,
        last: "Never",
      },
    ]);
    setOpen(false);
  };
  return (
    <div className="mx-auto max-w-4xl p-4 md:p-8">
      <PageHeader
        title="Databases"
        text="PostgreSQL and MySQL connections."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus />
                Add database
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90dvh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add database</DialogTitle>
                <DialogDescription>
                  Design preview: details are not sent or tested.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={add} className="space-y-3 text-sm">
                <label className="block">
                  Type
                  <select
                    name="type"
                    className="mt-1 block h-9 w-full rounded-md border border-input bg-background px-3"
                  >
                    <option>PostgreSQL</option>
                    <option>MySQL</option>
                  </select>
                </label>
                {fields.map(([name, label, type]) => (
                  <label key={name} className="block">
                    {label}
                    <Input
                      name={name}
                      type={type}
                      required
                      autoComplete="off"
                      className="mt-1"
                    />
                  </label>
                ))}
                <Button type="submit" className="w-full">
                  Save connection
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      {!dbs.length && (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-muted-foreground">
          No databases yet. Add one to start asking questions.
        </p>
      )}
      <ul className="divide-y divide-border rounded-lg border border-border empty:hidden">
        {dbs.map((d) => (
          <li key={d.id} className="flex items-center gap-3 p-4">
            <DatabaseIcon
              type={d.type}
              className="size-5 text-muted-foreground"
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium">{d.name}</p>
              <p className="truncate text-sm text-muted-foreground">
                {d.type} · {d.host}
              </p>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">
              {d.last === "Never" ? "Not connected yet" : `Connected ${d.last}`}
            </span>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${d.name}`}
                >
                  <Trash2 />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Remove {d.name}?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Its conversations can no longer run new queries.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => setDbs(dbs.filter((x) => x.id !== d.id))}
                  >
                    Remove
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </li>
        ))}
      </ul>
    </div>
  );
}
