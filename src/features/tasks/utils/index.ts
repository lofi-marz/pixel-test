import { EnumTaskStatus } from "@/gql/graphql";

export function taskStatusToLabel(status: EnumTaskStatus | "UNKNOWN" | null) {
  switch (status) {
    case "NEW":
      return "New";
    case "OFFER_ACCEPTED":
      return "In Progress";
    case "COMPLETED":
      return "Completed";
    default:
      return "Unknown";
  }
}

