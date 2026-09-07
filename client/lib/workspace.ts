import { useEffect, useState } from "react";
import type { CalendarEvent, Project, TeamMember } from "@shared/api";

export const seedProjects: Project[] = [
  { id: "p1", name: "Website redesign", description: "Refresh the marketing site and improve conversion.", tag: "Design", status: "In progress", progress: 72, dueDate: "2026-09-04", memberIds: ["m1", "m2"] },
  { id: "p2", name: "Product launch", description: "Coordinate the launch campaign across all channels.", tag: "Marketing", status: "In progress", progress: 48, dueDate: "2026-09-18", memberIds: ["m1", "m3"] },
  { id: "p3", name: "Growth experiments", description: "Validate acquisition ideas with fast experiments.", tag: "Research", status: "Completed", progress: 86, dueDate: "2026-08-28", memberIds: ["m2", "m4"] },
];
export const seedMembers: TeamMember[] = [
  { id: "m1", name: "Maya Chen", email: "maya@acme.co", role: "Product designer", status: "Active", projectIds: ["p1", "p2"] },
  { id: "m2", name: "Alex Morgan", email: "alex@acme.co", role: "Engineering lead", status: "Active", projectIds: ["p1", "p3"] },
  { id: "m3", name: "Sam Rivera", email: "sam@acme.co", role: "Marketing manager", status: "Away", projectIds: ["p2"] },
  { id: "m4", name: "Jordan Davis", email: "jordan@acme.co", role: "Administrator", status: "Active", projectIds: ["p3"] },
];
export const seedEvents: CalendarEvent[] = [
  { id: "e1", title: "Finalize campaign brief", description: "Final review with the marketing team.", date: "2026-08-27", startTime: "16:00", endTime: "17:00", projectId: "p2", assigneeId: "m3" },
  { id: "e2", title: "Team sync & standup", description: "Weekly team check-in.", date: "2026-08-28", startTime: "10:30", endTime: "11:00", projectId: "p1", assigneeId: "m1" },
];

export function usePersistedState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? initial; } catch { return initial; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue] as const;
}

export const uid = (prefix: string) => `${prefix}-${crypto.randomUUID()}`;