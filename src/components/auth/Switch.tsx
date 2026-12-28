import { Link } from "react-router";

export const Switch = ({
  text,
  to,
  label,
}: {
  text: string;
  to: string;
  label: string;
}) => (
  <p className="mt-6 text-center text-sm text-muted-foreground">
    {text}{" "}
    <Link
      to={to}
      className="font-medium text-foreground underline-offset-4 hover:underline"
    >
      {label}
    </Link>
  </p>
);
