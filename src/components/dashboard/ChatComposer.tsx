import type { Ref } from "react";
import { ArrowUp } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Db } from "../../layouts/DashboardLayout";
import { DatabaseIcon } from "./DatabaseIcon";

type Props = {
  dbs: Db[];
  dbId: string;
  locked: boolean;
  busy: boolean;
  value: string;
  inputRef: Ref<HTMLTextAreaElement>;
  onDbChange: (id: string) => void;
  onChange: (value: string) => void;
  onSend: () => void;
};

export function ChatComposer({
  dbs,
  dbId,
  locked,
  busy,
  value,
  inputRef,
  onDbChange,
  onChange,
  onSend,
}: Props) {
  const db = dbs.find((d) => d.id === dbId);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSend();
      }}
      className="w-full rounded-2xl border border-input bg-card p-3 text-left shadow-lg shadow-foreground/5 transition-colors focus-within:border-ring"
    >
      <textarea
        ref={inputRef}
        rows={2}
        value={value}
        disabled={!db}
        aria-label="Question"
        placeholder={
          db ? `Ask anything about ${db.name}…` : "Select a database to start"
        }
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            onSend();
          }
        }}
        className="w-full resize-none bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground"
      />
      <div className="mt-2 flex items-center justify-between gap-2">
        {!dbs.length || (locked && !db) ? (
          <Link to="/app/databases" className="text-sm underline">
            {locked ? "This database was removed" : "Add a database"}
          </Link>
        ) : locked && db ? (
          <span
            title="Database is fixed for this conversation"
            className="flex min-w-0 items-center gap-2 rounded-md bg-muted px-3 py-1.5 text-sm"
          >
            <DatabaseIcon type={db.type} />
            <span className="truncate">{db.name}</span>
          </span>
        ) : (
          <Select value={db ? dbId : ""} onValueChange={onDbChange}>
            <SelectTrigger
              className="w-auto max-w-[75%] gap-2"
              aria-label="Database"
            >
              <SelectValue placeholder="Select database" />
            </SelectTrigger>
            <SelectContent>
              {dbs.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  <span className="flex items-center gap-2">
                    <DatabaseIcon type={d.type} />
                    {d.name}
                    <span className="text-muted-foreground">{d.type}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Button
          type="submit"
          size="icon"
          className="ml-auto rounded-full"
          aria-label="Send"
          disabled={!value.trim() || busy || !db}
        >
          <ArrowUp />
        </Button>
      </div>
    </form>
  );
}
