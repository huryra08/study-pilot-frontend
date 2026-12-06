import { format, formatDistanceToNow } from "date-fns";

export const fmtDate = (d: string | Date) => format(new Date(d), "MMM d, yyyy");
export const fmtDateTime = (d: string | Date) => format(new Date(d), "MMM d, yyyy h:mm a");
export const fmtRelative = (d: string | Date) => formatDistanceToNow(new Date(d), { addSuffix: true });
export const fmtUsd = (n: number) => `$${n < 0.01 && n > 0 ? n.toFixed(4) : n.toFixed(2)}`;
export const fmtNumber = (n: number) => new Intl.NumberFormat("en-US").format(n);
export const fmtMinutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`);
