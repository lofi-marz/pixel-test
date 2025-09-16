import { EnumTaskStatus } from "@/gql/graphql";

export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: EnumTaskStatus | null;
};
