import { clearCookieHeader, isSecureRequest } from "../../../lib/auth";

export const onRequestPost: PagesFunction = async ({ request }) => {
  return Response.json(
    { ok: true },
    { headers: { "Set-Cookie": clearCookieHeader(isSecureRequest(request)) } }
  );
};
