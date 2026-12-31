export async function onRequestGet({ request, env }) {
  // TODO: tạo URL https://github.com/login/oauth/authorize
  //       với client_id, redirect_uri (origin + /api/callback), scope
  // TODO: trả về chuyển hướng 302 tới URL đó
  return new Response("Chưa cài đặt", { status: 501 });
}
