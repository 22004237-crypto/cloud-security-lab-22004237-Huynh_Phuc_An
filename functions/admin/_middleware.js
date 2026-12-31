export async function onRequest({ request, env, next }) {
  const origin = new URL(request.url).origin;
  const toLogin = (reason) =>
    Response.redirect(origin + "/login.html?reason=" + reason, 302);

  // 1. Đọc cookie
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)cf_lab_session=([^;]+)/);
  if (!match) return toLogin("unauthenticated");

  // 2. Kiểm tra chữ ký và thời hạn
  let data;
  try {
    const [header, payload, signature] = match[1].split(".");
    const enc = new TextEncoder();
    const decode = (s) => atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const key = await crypto.subtle.importKey("raw", enc.encode(env.SESSION_SECRET),
      { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("HMAC", key,
      Uint8Array.from(decode(signature), (c) => c.charCodeAt(0)),
      enc.encode(header + "." + payload));
    if (!valid) return toLogin("invalid_token");
    data = JSON.parse(decode(payload));
    if (!data.exp || data.exp < Date.now() / 1000) return toLogin("invalid_token");
  } catch {
    return toLogin("invalid_token");
  }

  // 3. Kiểm tra quyền
  const allowed = (env.ALLOWED_USERS || "").split(",").map((u) => u.trim().toLowerCase());
  if (!allowed.includes(String(data.username).toLowerCase())) {
    return new Response(
      `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>403</title>
       <link rel="stylesheet" href="/style.css"></head><body>
       <main><section class="wrap"><h2>403 – Không có quyền</h2>
       <p>Tài khoản ${data.username} không được phép truy cập.</p>
       <a class="btn" href="/api/logout">Đăng xuất</a></section></main>
       <footer>Huỳnh Phúc An – 22004237</footer></body></html>`,
      { status: 403, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }

  // 4. Đạt hết thì cho đi tiếp
  return next();
}
