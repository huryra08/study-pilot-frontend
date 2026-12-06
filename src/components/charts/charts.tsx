"use client";

import { fmtUsd } from "@/lib/format";
import { format } from "date-fns";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const axis = { fontSize: 12, fill: "var(--muted-foreground)" };
const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  color: "var(--popover-foreground)",
  fontSize: 12,
};

export function ScoreTrendChart({ data }: { data: { date: string; percentage: number }[] }) {
  const rows = data.map((d) => ({ label: format(new Date(d.date), "MMM d"), score: d.percentage }));
  return (
    <div className="h-64 w-full" role="img" aria-label="Quiz score trend">
      <ResponsiveContainer>
        <LineChart data={rows} margin={{ top: 8, right: 12, bottom: 0, left: -16 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={false} />
          <YAxis domain={[0, 100]} tick={axis} tickLine={false} axisLine={false} unit="%" />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Score"]} />
          <Line type="monotone" dataKey="score" stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SubjectBarChart({ data }: { data: { name: string; averageScore: number; color: string }[] }) {
  return (
    <div className="h-64 w-full" role="img" aria-label="Average score per subject">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -16 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="name" tick={axis} tickLine={false} axisLine={false} />
          <YAxis domain={[0, 100]} tick={axis} tickLine={false} axisLine={false} unit="%" />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Average"]} cursor={{ fill: "var(--muted)" }} />
          <Bar dataKey="averageScore" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DailyAiChart({ data }: { data: { day: string; requests: number; costUsd: number }[] }) {
  const rows = data.map((d) => ({ label: format(new Date(d.day), "MMM d"), requests: d.requests, cost: d.costUsd }));
  return (
    <div className="h-64 w-full" role="img" aria-label="AI requests and cost per day">
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={false} />
          <YAxis yAxisId="r" tick={axis} tickLine={false} axisLine={false} allowDecimals={false} />
          <YAxis yAxisId="c" orientation="right" tick={axis} tickLine={false} axisLine={false} tickFormatter={(v) => fmtUsd(Number(v))} />
          <Tooltip
            contentStyle={tooltipStyle}
            cursor={{ fill: "var(--muted)" }}
            formatter={(v, name) => (name === "cost" ? [fmtUsd(Number(v)), "Est. cost"] : [v, "Requests"])}
          />
          <Bar yAxisId="r" dataKey="requests" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
