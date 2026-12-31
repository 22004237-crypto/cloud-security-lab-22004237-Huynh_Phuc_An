export async function onRequestGet({ request, env }) {
  const origin = new URL(request.url).origin;   // địa chỉ web của bạn
  const url = new URL("https://github.com/login/oauth/authorize");

  url.searchParams.set("client_id",env.GITHUB_CLIENT_ID);
  url.searchParams.set("redirect_uri", origin + "/api/callback");
  url.searchParams.set("scope", "read:user");

  return Response.redirect(url.toString(), 302);
}
