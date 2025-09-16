import { TypedDocumentString } from "@/gql/graphql";
import { API_URL } from "./consts";
import z from "zod/v3";

const graphQLErrorSchema = z.object({
  message: z.string(),
  extensions: z.object({ code: z.string() }),
});
type GraphQLError = z.infer<typeof graphQLErrorSchema>;
export function isGraphQLError(error: unknown): error is GraphQLError {
  const res = graphQLErrorSchema.safeParse(error);
  return res.success;
}
export async function gqlFetch<Result, Variables>({
  cache = "force-cache",
  headers,
  query,
  variables,
  tags,
}: {
  cache?: RequestCache;
  headers?: HeadersInit;
  query: TypedDocumentString<Result, Variables>;
  variables?: Variables;
  tags?: string[];
}): Promise<{ status: number; body: Result } | never> {
  console.log("GQL Fetch:", { query, variables });
  try {
    const result = await fetch("https://asktask-api.stagelab.co.uk/graphql", {
      method: "POST",
      headers: {
        accept: "*/*",
        "content-type": "application/json",
        "access-control-allow-methods": "GET, POST",
        ...headers,
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables }),
      }),
      cache,
      ...(tags && { next: { tags } }),
    });

    const body = await result.json();
    console.log("Body:", body);
    if (body.errors) {
      throw body.errors[0];
    }

    return {
      status: result.status,
      body: body.data,
    };
  } catch (e) {
    console.error("GraphQL Fetch error:", e);
    throw e;
  }
}
