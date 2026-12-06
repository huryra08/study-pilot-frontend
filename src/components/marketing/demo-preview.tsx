"use client";

import {
  BookOpenText,
  Check,
  CircleHelp,
  Layers,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "summary", label: "Summary", icon: BookOpenText },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quiz", label: "Quiz", icon: CircleHelp },
] as const;

type DemoTab = (typeof tabs)[number]["id"];

export default function DemoPreview() {
  const [activeTab, setActiveTab] = useState<DemoTab>("summary");

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border bg-card shadow-lg shadow-primary/5">
      <div className="flex flex-col gap-3 border-b bg-muted/30 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="size-4" />
          </span>
          <span>Cell Biology · Study kit</span>
        </div>
        <div
          role="tablist"
          aria-label="Study kit examples"
          className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1"
        >
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`demo-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              aria-controls="demo-panel"
              onClick={() => setActiveTab(id)}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
                activeTab === id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-tab-${activeTab}`}
        className="min-h-64 p-5 sm:p-8"
      >
        {activeTab === "summary" && (
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Key ideas · 2 min read
            </p>
            <h3 className="mt-3 text-xl font-semibold">
              How cells turn light into energy
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Photosynthesis converts light energy into chemical energy. In
              chloroplasts, chlorophyll captures sunlight to help transform
              carbon dioxide and water into glucose and oxygen.
            </p>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                <span>
                  <strong>Light reactions</strong> capture energy and release
                  oxygen.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                <span>
                  <strong>Calvin cycle</strong> uses that energy to build
                  glucose.
                </span>
              </li>
            </ul>
          </div>
        )}

        {activeTab === "flashcards" && (
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Flashcard · 1 of 8
            </p>
            <div className="mt-4 flex min-h-40 w-full flex-col items-center justify-center rounded-xl border bg-gradient-to-br from-primary/5 to-teal-500/5 p-6">
              <p className="text-xs text-muted-foreground">
                What is the role of chlorophyll?
              </p>
              <div className="my-4 h-px w-12 bg-primary/30" />
              <p className="text-base font-medium">
                It absorbs light energy to drive photosynthesis.
              </p>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Review again tomorrow · Spaced repetition
            </p>
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="mx-auto max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Quick quiz · Question 1 of 5
            </p>
            <h3 className="mt-3 font-semibold">
              Where does photosynthesis take place?
            </h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {["Mitochondria", "Chloroplasts", "Ribosomes", "Nucleus"].map(
                (answer) => (
                  <div
                    key={answer}
                    className={cn(
                      "flex items-center justify-between rounded-lg border px-4 py-3 text-sm",
                      answer === "Chloroplasts" &&
                        "border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300",
                    )}
                  >
                    {answer}
                    {answer === "Chloroplasts" && <Check className="size-4" />}
                  </div>
                ),
              )}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Chloroplasts contain chlorophyll, which captures light energy.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
