import { EnumTaskStatus } from "@/gql/graphql";

export function taskStatusToLabel(status: EnumTaskStatus | "UNKNOWN" | null) {
  switch (status) {
    case "NEW":
      return "New";
    case "OFFER_ACCEPTED":
      return "Offer Accepted";
    case "COMPLETED":
      return "Completed";
    default:
      return "Unknown";
  }
}


