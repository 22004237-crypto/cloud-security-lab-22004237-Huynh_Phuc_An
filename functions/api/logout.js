export async function onRequest({ request }) {
  // TODO: Set-Cookie cf_lab_session rỗng với Max-Age=0, chuyển 302 về /
  return new Response("Chưa cài đặt", { status: 501 });
}
