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
    title: "Upload your notes",
    text: "PDF, Word, plain text or markdown. We pull out the text and keep it under the right subject.",
    tint: "from-sky-500/20 to-cyan-500/10 text-sky-500",
  },
  {
    icon: BrainCircuit,
    title: "Short summaries",
    text: "Long chapter? Get the main points in a few lines before you decide what to study first.",
    tint: "from-violet-500/20 to-indigo-500/10 text-violet-500",
  },
  {
    icon: Layers,
    title: "Flashcards that come back",
    text: "Cards you get wrong show up again sooner. Cards you know wait longer.",
    tint: "from-fuchsia-500/20 to-pink-500/10 text-fuchsia-500",
  },
  {
    icon: Target,
    title: "Quizzes with explanations",
    text: "Take a quiz made from your own notes and see why each answer is right or wrong.",
    tint: "from-amber-500/20 to-orange-500/10 text-amber-500",
  },
  {
    icon: MessageSquare,
    title: "Ask your notes",
    text: "Type a question and get an answer taken from your pages, with the source shown next to it.",
    tint: "from-emerald-500/20 to-teal-500/10 text-emerald-500",
  },
  {
    icon: CalendarCheck,
    title: "A plan for the days left",
    text: "Enter your exam date and how many hours you have each day. Get a list of what to study and when.",
    tint: "from-rose-500/20 to-red-500/10 text-rose-500",
  },
];

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload a PDF",
    text: "Add a lecture note or chapter and file it under a subject.",
  },
  {
    icon: Sparkles,
    number: "02",
    title: "Get a quiz in seconds",
    text: "Choose a summary, flashcards or a quiz. It uses only what is in your note.",
  },
  {
    icon: BookOpenCheck,
    number: "03",
    title: "Review what you missed",
    text: "Go back to the weak spots a little every day until they stick.",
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
              <Sparkles className="size-4" /> Built by a student, for exam week
            </p>
            <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Stop rereading.{" "}
              <span className="bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                Start remembering.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-balance text-muted-foreground sm:text-lg">
              Drop in your lecture notes or PDFs. StudyPilot turns them into
              quizzes and flashcards, answers your questions from your own pages,
              and plans the days before your exam.
            </p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full px-6 text-base sm:w-auto",
                )}
              >
                Try it with your notes <ArrowRight className="ml-1 size-4" />
              </Link>
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-11 w-full px-6 text-base sm:w-auto",
                )}
              >
                I have an account
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Made by Abu Huryra. Free while I am still building it.
            </p>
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
                Three steps, nothing fancy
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

        <section id="why" className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Why I built this
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            My notes were a mess before every exam
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            I kept PDFs, slides and handwritten pages in a dozen places, and
            revision usually meant rereading everything the night before. I
            wanted one place where I could drop my notes, get tested on them,
            and see what I still did not know. So I built StudyPilot, mostly for
            myself, and now you can use it too.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Abu Huryra, developer of StudyPilot
          </p>
        </section>

        <section id="features" className="border-y border-border/70 bg-muted/30 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                What you can do
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Six things StudyPilot does with your notes
              </h2>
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

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                A quick look
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                What you get from one set of notes
              </h2>
              <p className="mt-3 text-muted-foreground">
                These examples come from a single biology note. Switch between
                the summary, the flashcards and the quiz.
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
              <h3 className="font-semibold">See what you have covered</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Your quiz scores and the cards you have mastered are kept in one
                place, so you know where to spend the next hour.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-300">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <h3 className="font-semibold">Your notes stay yours</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Only you can see what you upload, and the answers come from your
                own pages, not from the internet.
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
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Got an exam coming up?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Upload one note and see what it turns into. It takes about a
                minute.
              </p>
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-7 h-11 px-6 text-base",
                )}
              >
                Create a free account <ArrowRight className="ml-1 size-4" />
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
              A study tool made by one student developer, to make exam
              revision less stressful.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <div className="mt-3 flex flex-col items-start gap-2.5 text-sm text-muted-foreground">
              <Link
                href="#features"
                className="transition-colors hover:text-foreground"
              >
                What you can do
              </Link>
              <Link
                href="#how-it-works"
                className="transition-colors hover:text-foreground"
              >
                How it works
              </Link>
              <Link
                href="#why"
                className="transition-colors hover:text-foreground"
              >
                Why I built this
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
                href="https://github.com/huryra08"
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
              AI-generated study materials are a learning aid. Please check key
              facts against your course materials.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}