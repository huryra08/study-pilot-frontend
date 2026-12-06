import { Compass } from "lucide-react";

export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm"
      style={{ width: size, height: size }}
    >
      <Compass style={{ width: size * 0.58, height: size * 0.58 }} aria-hidden="true" />
    </span>
  );
}
