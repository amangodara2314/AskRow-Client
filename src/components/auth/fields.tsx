import { useState, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { Controller, type Control, type ControllerRenderProps, type FieldValues, type Path } from "react-hook-form";
import { Check, Circle, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field as UIField, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type StringField<T extends FieldValues> = Omit<ControllerRenderProps<T, Path<T>>, "value"> & {
  value: string;
  id: string;
  "aria-invalid": boolean;
};

export function Field<T extends FieldValues>({ control, name, label, action, below, children }: {
  control: Control<T>; name: Path<T>; label: string; action?: ReactNode; below?: (value: string) => ReactNode; children: (field: StringField<T>) => ReactElement;
}) {
  return (
    <Controller control={control} name={name} render={({ field, fieldState }) => {
      const value = String(field.value);
      return (
        <UIField data-invalid={fieldState.invalid}>
          <div className="flex justify-between text-sm">
            <FieldLabel htmlFor={String(name)}>{label}</FieldLabel>
            {action}
          </div>
          {children({
            ...field,
            value,
            id: String(name),
            "aria-invalid": fieldState.invalid,
          })}
          {below?.(value)}
          <div className="min-h-5">
            <FieldError
              className="motion-safe:animate-in motion-safe:fade-in"
              errors={fieldState.error ? [fieldState.error] : []}
            />
          </div>
        </UIField>
      );
    }} />
  );
}

export function PasswordInput(props: ComponentProps<typeof Input>) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? "text" : "password"} className="pr-10" />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="absolute inset-y-0 right-0 rounded-md px-3 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

const rules: [string, (v: string) => boolean][] = [
  ["6 to 20 characters", (v) => v.length >= 6 && v.length <= 20],
  ["Lowercase letter", (v) => /[a-z]/.test(v)],
  ["Uppercase letter", (v) => /[A-Z]/.test(v)],
  ["Number", (v) => /\d/.test(v)],
];

export function PasswordRequirements({ value }: { value: string }) {
  return (
    <ul className="grid grid-cols-2 gap-1 text-xs">
      {rules.map(([label, test]) => {
        const met = test(value.trim());
        const Icon = met ? Check : Circle;
        return <li key={label} className={`flex items-center gap-1.5 transition-colors ${met ? "text-primary" : "text-muted-foreground"}`}><Icon className="size-3" />{label}<span className="sr-only">{met ? " met" : " not met"}</span></li>;
      })}
    </ul>
  );
}

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return <Button type="submit" className="w-full" disabled={busy} aria-busy={busy}>{busy && <Loader2 className="motion-safe:animate-spin" />}{children}</Button>;
}

export function ServerError({ message }: { message?: string }) {
  return message ? <p role="alert" className="rounded-md border border-destructive/40 p-3 text-sm text-destructive">{message}</p> : null;
}
