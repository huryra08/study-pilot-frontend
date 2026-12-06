import { ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function AccessDenied() {
  return (
    <div className="flex h-[70vh] w-full items-center justify-center px-4">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-destructive/10 p-4">
          <ShieldAlert className="size-8 text-destructive" />
        </div>
        <div>
          <h1 className="text-lg font-semibold">You do not have access to this page</h1>
          <p className="text-sm text-muted-foreground">
            Go back to{" "}
            <Link href="/dashboard" className="underline">
              your dashboard
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
