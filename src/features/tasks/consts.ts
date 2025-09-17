export const DEFAULT_TASKS_LIMIT = 20;
export const TAGS = {
  tasks: "tasks",
  userTasks: "userTasks",
};

export const TASKS_STATUSES = [
  "UNKNOWN",
  "NEW",
  "OFFER_ACCEPTED",
  "COMPLETED",
] as const;
export const TASK_STATUS_SLUGS = [
  "unknown",
  "new",
  "offer-accepted",
  "completed",
] as const;
export const TASK_STATUS_SLUG_MAP: Record<
  (typeof TASKS_STATUSES)[number],
  (typeof TASK_STATUS_SLUGS)[number]
> = {
  UNKNOWN: "unknown",
  NEW: "new",
  OFFER_ACCEPTED: "offer-accepted",
  COMPLETED: "completed",
};

export const STATUS_SLUG_TASK_MAP: Record<
  (typeof TASK_STATUS_SLUGS)[number],
  (typeof TASKS_STATUSES)[number]
> = {
  unknown: "UNKNOWN",
  new: "NEW",
  "offer-accepted": "OFFER_ACCEPTED",
  completed: "COMPLETED",
};
