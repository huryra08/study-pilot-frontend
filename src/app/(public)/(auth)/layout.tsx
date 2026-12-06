import Logo from "@/assets/svg/Logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { BrainCircuit, CalendarCheck, Layers } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const points = [
  { icon: Layers, text: "Flashcards and quizzes generated from your own notes" },
  { icon: BrainCircuit, text: "Chat with your notes and get answers with sources" },
  { icon: CalendarCheck, text: "A day-by-day revision plan that fits your exam date" },
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-primary to-[oklch(0.45_0.12_200)] p-10 text-primary-foreground lg:flex">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
          <Logo /> StudyPilot
        </Link>
        <div className="space-y-6">
          <h2 className="max-w-md text-3xl leading-tight font-semibold">Study smarter, not longer.</h2>
          <ul className="space-y-4">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-primary-foreground/90">
                <Icon className="mt-0.5 size-5 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-primary-foreground/70">Your notes stay private to your account.</p>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-4 lg:justify-end">
          <Link href="/" className="flex items-center gap-2 font-semibold lg:hidden">
            <Logo size={30} /> StudyPilot
          </Link>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
