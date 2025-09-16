import { NextRequest, NextResponse } from "next/server";
import { accessTokenSchema } from "./schemas";
import { TOKEN_REFRESH_THRESHOLD_SECONDS } from "./consts";
import { getCurrentUser } from "./api";

const protectedPaths: string[] = [];
export async function updateSession(request: NextRequest) {
  let nextResponse = NextResponse.next({
    request,
  });

  const user = await getCurrentUser();

  if (
    !user &&
    protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  return nextResponse;
}
