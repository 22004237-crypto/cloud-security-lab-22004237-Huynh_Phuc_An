export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const to = (path) => Response.redirect(url.origin + path, 302);

  // 1. Lấy mã GitHub gửi về
  const code = url.searchParams.get("code");
  if (!code) return to("/login.html?reason=oauth_cancelled");

  // 2. Đổi mã lấy access token
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code }),
  });
  const data = await res.json();
  if (!data.access_token) return to("/login.html?reason=token_failed");

  // 3. Hỏi username
  const userRes = await fetch("https://api.github.com/user", {
    headers: { Authorization: "Bearer " + data.access_token	, "User-Agent": "lab02" },
  });
  if (!userRes.ok) return to("/login.html?reason=token_failed");
  const user = await userRes.json();

  // 4. Tạo JWT
  const enc = new TextEncoder();
  const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const part = (obj) => b64url(enc.encode(JSON.stringify(obj)));
  const now = Math.floor(Date.now() / 1000);
  const body = part({ alg: "HS256", typ: "JWT" }) + "." +
    part({ username: user.login, provider: "github", iat: now, exp: now + 3600 });
  const key = await crypto.subtle.importKey("raw", enc.encode(env.SESSION_SECRET),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(body));

  // 5. Đặt cookie rồi vào /admin/
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/admin/",
      "Set-Cookie": `cf_lab_session=${body}.${b64url(sig)}; Path=/; Max-Age=3600; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}
