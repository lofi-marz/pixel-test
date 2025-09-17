import { EnumTaskStatus } from "@/gql/graphql";
import { TASK_STATUS_SLUGS } from "./consts";

export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: EnumTaskStatus | null;
  user?: {
    id: string;
    firstName: string;
  };
};

export type TaskStatusSlug = (typeof TASK_STATUS_SLUGS)[number];
