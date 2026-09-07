/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export type ProjectStatus = "Planning" | "In progress" | "Completed";
export type MemberStatus = "Active" | "Away";

export interface Project {
  id: string;
  name: string;
  description: string;
  tag: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  memberIds: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  status: MemberStatus;
  projectIds: string[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  projectId: string;
  assigneeId: string;
}
