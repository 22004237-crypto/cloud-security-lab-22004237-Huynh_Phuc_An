export async function onRequest({ request, env, next }) {
  // TODO 1: lấy cookie cf_lab_session từ header "Cookie".
  //         Không có -> 302 về /login.html?reason=unauthenticated
  // TODO 2: tách JWT thành 3 phần, kiểm tra chữ ký HS256 bằng env.SESSION_SECRET
  //         (crypto.subtle.importKey + verify) và kiểm tra exp.
  //         Sai -> 302 về /login.html?reason=invalid_token
  // TODO 3: username không có trong env.ALLOWED_USERS -> trả HTML 403
  //         (chân trang ghi "Huỳnh Phúc An – 22004237")
  // TODO 4: đạt hết -> return next();
  return new Response("Chưa cài đặt", { status: 403 });
}
