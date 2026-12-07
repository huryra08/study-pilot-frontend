import {
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  CalendarCheck,
  FileText,
  Layers,
  LogIn,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Upload,
} from "lucide-react";
import Link from "next/link";
import Logo from "@/assets/svg/Logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import DemoPreview from "@/components/marketing/demo-preview";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: FileText,
    title: "Upload any notes",
    text: "PDF, Word, text or markdown. We extract the text and keep it organised by subject.",
    tint: "from-sky-500/20 to-cyan-500/10 text-sky-500",
  },
  {
    icon: BrainCircuit,
    title: "AI summaries",
    text: "Get a concise summary and the key points of any note in seconds.",
    tint: "from-violet-500/20 to-indigo-500/10 text-violet-500",
  },
  {
    icon: Layers,
    title: "Smart flashcards",
    text: "Auto-generated cards with spaced repetition so you review at the right time.",
    tint: "from-fuchsia-500/20 to-pink-500/10 text-fuchsia-500",
  },
  {
    icon: Target,
    title: "Quizzes that score themselves",
    text: "Generate multiple-choice quizzes, take them, and see explanations for every answer.",
    tint: "from-amber-500/20 to-orange-500/10 text-amber-500",
  },
  {
    icon: MessageSquare,
    title: "Chat with your notes",
    text: "Ask questions and get answers grounded in your own material, with sources.",
    tint: "from-emerald-500/20 to-teal-500/10 text-emerald-500",
  },
  {
    icon: CalendarCheck,
    title: "Revision planner",
    text: "Tell us your exam date and daily hours. Get a realistic day-by-day plan.",
    tint: "from-rose-500/20 to-red-500/10 text-rose-500",
  },
];

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Add your notes",
    text: "Drop in a PDF or document and keep everything together by subject.",
  },
  {
    icon: Sparkles,
    number: "02",
    title: "Get your study kit",
    text: "StudyPilot turns your material into summaries, flashcards and quizzes.",
  },
  {
    icon: BookOpenCheck,
    number: "03",
    title: "Learn a little every day",
    text: "Practice with spaced repetition and see what you’ve mastered.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <Logo size={32} /> StudyPilot
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-1 sm:gap-3"
          >
            <ThemeToggle />
            <Link
              href="/login"
              aria-label="Log in"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "inline-flex",
              )}
            >
              <LogIn aria-hidden="true" className="size-4 sm:hidden" />
              <span className="hidden sm:inline">Log in</span>
            </Link>
            <Link
              href="/register"
              className={cn(buttonVariants(), "h-9 px-3 sm:px-4")}
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative isolate px-4 pb-20 pt-16 text-center sm:pt-20 md:pb-24 md:pt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 50% 12%, rgba(99, 102, 241, 0.19), transparent 52%), radial-gradient(ellipse at 50% 70%, rgba(45, 212, 191, 0.08), transparent 48%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(148, 163, 184, 0.45) 0.7px, transparent 0.7px)",
              backgroundSize: "24px 24px",
              maskImage: "linear-gradient(to bottom, black, transparent 75%)",
            }}
          />
          <div className="mx-auto max-w-6xl">
            <p className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="size-4" /> Your AI study partner
            </p>
            <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Turn your notes into everything you need to{" "}
              <span className="bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                ace the exam
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-balance text-muted-foreground sm:text-lg">
              Upload your notes once. StudyPilot creates summaries, flashcards
              and quizzes, answers your questions, and plans your revision.
            </p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full px-6 text-base sm:w-auto",
                )}
              >
                Start studying free <ArrowRight className="ml-1 size-4" />
              </Link>
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-11 w-full px-6 text-base sm:w-auto",
                )}
              >
                I already have an account
              </Link>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="border-y border-border/70 bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                How it works
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                From notes to know-how in three steps
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3 md:gap-5">
              {steps.map(({ icon: Icon, number, title, text }, index) => (
                <div
                  key={number}
                  className="relative rounded-2xl border bg-card/80 p-6 shadow-sm sm:p-7"
                >
                  {index < steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute -right-3 top-12 z-10 hidden h-px w-6 bg-gradient-to-r from-primary/40 to-transparent md:block"
                    />
                  )}
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-teal-400/10 text-primary ring-1 ring-primary/10">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-sm font-semibold tracking-widest text-muted-foreground/60">
                      {number}
                    </span>
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Made for your next study session
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Everything in one calm place
              </h2>
              <p className="mt-4 text-muted-foreground">
                Spend less time organising and more time understanding what
                matters.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, text, tint }) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div
                    className={cn(
                      "mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 ring-black/5 dark:ring-white/10",
                      tint,
                    )}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-muted/30 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                A little preview
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                See your study kit take shape
              </h2>
              <p className="mt-3 text-muted-foreground">
                Switch between examples generated from the same biology notes.
              </p>
            </div>
            <DemoPreview />
          </div>
        </section>

        <section
          id="trust"
          className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 md:grid-cols-2 md:gap-12 md:py-16"
        >
          <div className="flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <TrendingUp className="size-5" />
            </span>
            <div>
              <h3 className="font-semibold">See your progress</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Track quiz scores, study streaks and the cards you have
                mastered.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-300">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <h3 className="font-semibold">Private by design</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Your notes are only visible to you, and AI answers come from
                your own material.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 pb-16 sm:pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-teal-500/10 px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
            />
            <div className="relative">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Your next study session starts here
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Ready to study smarter?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Bring your notes. We&apos;ll help you turn them into a plan you
                can actually follow.
              </p>
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-7 h-11 px-6 text-base",
                )}
              >
                Start studying free <ArrowRight className="ml-1 size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-muted/20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-5">
          <div className="sm:col-span-2">
            <Link
              href="/"
              className="flex w-fit items-center gap-2 text-lg font-semibold"
            >
              <Logo size={30} /> StudyPilot
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A calmer way to turn your notes into a study plan that works for
              you.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <div className="mt-3 flex flex-col items-start gap-2.5 text-sm text-muted-foreground">
              <Link
                href="#features"
                className="transition-colors hover:text-foreground"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="transition-colors hover:text-foreground"
              >
                How it works
              </Link>
              <Link
                href="#trust"
                className="transition-colors hover:text-foreground"
              >
                Privacy by design
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Get started</h2>
            <div className="mt-3 flex flex-col items-start gap-2.5 text-sm text-muted-foreground">
              <Link
                href="/login"
                className="transition-colors hover:text-foreground"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="transition-colors hover:text-foreground"
              >
                Create an account
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                GitHub <span className="sr-only">(opens in a new tab)</span>
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold">More</h2>
            <div className="mt-3 flex flex-col items-start gap-2.5 text-sm text-muted-foreground">
              <Link
                href="#trust"
                className="transition-colors hover:text-foreground"
              >
                Privacy
              </Link>
              <Link
                href="#study-guidance"
                className="transition-colors hover:text-foreground"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border/70">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} StudyPilot</p>
            <p id="study-guidance">
              AI-generated study materials are a learning aid; check key facts
              against your course materials.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
