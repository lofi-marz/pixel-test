import { TypedDocumentString } from "@/gql/graphql";
import { API_URL } from "./consts";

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
  try {
    console.log("Fetching API URL: ", API_URL);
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
    console.log(await result.clone().text());
    const body = await result.json();

    if (body.errors) {
      throw body.errors[0];
    }

    return {
      status: result.status,
      body: body.data,
    };
  } catch (e) {
    console.log("Error: ", e);
    throw {
      error: e,
      query,
    };
  }
}
