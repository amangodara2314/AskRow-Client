import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/dashboard/PageHeader";

export default function Settings() {
  const [note, setNote] = useState("");
  const save = (e: FormEvent) => {
    e.preventDefault();
    setNote("Design preview: changes are not saved.");
  };
  return (
    <div className="mx-auto max-w-xl p-4 md:p-8">
      <PageHeader title="Account settings" text="Manage your profile." />
      <form
        onSubmit={save}
        className="space-y-4 rounded-lg border border-border p-4 text-sm"
      >
        <label className="block">
          Full name
          <Input
            defaultValue="John Doe"
            required
            minLength={3}
            maxLength={20}
            className="mt-1"
          />
        </label>
        <label className="block">
          Email
          <Input
            defaultValue="john@company.com"
            readOnly
            className="mt-1 text-muted-foreground"
          />
        </label>
        <Button type="submit">Save changes</Button>
        <p role="status" className="min-h-5 text-muted-foreground">
          {note}
        </p>
      </form>
      <Button asChild variant="outline" className="mt-4">
        <Link to="/login">Sign out</Link>
      </Button>
    </div>
  );
}
