export async function onRequestGet({ request, env }) {
  // TODO 1: lấy code; không có -> /login.html?reason=oauth_cancelled
  // TODO 2: POST https://github.com/login/oauth/access_token (Accept: application/json)
  //         thất bại -> /login.html?reason=token_failed
  // TODO 3: GET https://api.github.com/user (Authorization, User-Agent) lấy login
  // TODO 4: ký JWT HS256 {username, provider, iat, exp = iat + 3600}
  // TODO 5: Set-Cookie cf_lab_session (tự chọn cờ bảo mật), chuyển về /admin/
  return new Response("Chưa cài đặt", { status: 501 });
}
