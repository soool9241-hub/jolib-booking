import { serve } from "https://deno.land/std@0.177.0/http/server.ts";

const SOLAPI_API_KEY = Deno.env.get("SOLAPI_API_KEY") ?? "";
const SOLAPI_API_SECRET = Deno.env.get("SOLAPI_API_SECRET") ?? "";
const SOLAPI_SENDER = Deno.env.get("SOLAPI_SENDER") ?? "";
// 예약 알림을 받을 운영자 번호 (쉼표로 구분, Supabase 비밀 설정 ADMIN_PHONES. 코드에는 번호를 적지 않는다)
const ADMIN_PHONES = (Deno.env.get("ADMIN_PHONES") ?? "").split(",").map((p) => p.replace(/[^0-9]/g, "")).filter(Boolean);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function generateSignature(date: string, salt: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(date + salt));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateSalt(length = 32): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, (b) => chars[b % chars.length]).join("");
}

async function sendSms(to: string, text: string) {
  // Solapi HMAC-SHA256 인증
  const date = new Date().toISOString();
  const salt = generateSalt();
  const signature = await generateSignature(date, salt, SOLAPI_API_SECRET);
  const authHeader = `HMAC-SHA256 apiKey=${SOLAPI_API_KEY}, date=${date}, salt=${salt}, signature=${signature}`;
  const res = await fetch("https://api.solapi.com/messages/v4/send", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: authHeader },
    body: JSON.stringify({ message: { to: to.replace(/-/g, ""), from: SOLAPI_SENDER, text } }),
  });
  return await res.json();
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { booking } = await req.json();
    if (!booking || !booking.phone) {
      return new Response(JSON.stringify({ error: "No booking data" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const payLabel = booking.payment === "transfer" ? "계좌이체" : "카드결제";
    const priceStr = (booking.total_price ?? 0).toLocaleString() + "원";
    const bankInfo = booking.payment === "transfer"
      ? "\n\n💰 입금 계좌\n기업은행 056-108526-02-016 임세진\n예약자명으로 입금해주세요!"
      : "\n\n💳 현장에서 카드결제 해주세요!";

    const message =
      `[조립공간] 예약 안내\n\n` +
      `📅 ${booking.date} ${booking.time}\n` +
      `👤 ${booking.name}님 (${booking.count}명)\n` +
      `💵 ${payLabel} ${priceStr}\n` +
      `📍 달팽이아지트 펜션\n` +
      `전북 완주군 소양면 해월신앙길 92` +
      bankInfo +
      `\n\n조립공간에서 만나요! 🧩`;

    const kids = [1, 2, 3, 4, 5, 6]
      .map((i) => String(booking[`children${i}`] ?? "").split("/")[0])
      .filter(Boolean)
      .join(", ");
    const adminMessage =
      `[조립공간] 새 예약 들어왔어요 🔔\n` +
      `📅 ${booking.date} ${booking.time}\n` +
      `👤 ${booking.name}님 · ${booking.phone}\n` +
      `👧 어린이 ${booking.count}명${kids ? ` (${kids})` : ""}\n` +
      `💵 ${payLabel} ${priceStr} (${booking.status ?? "입금대기"})`;

    // 손님 문자
    const smsData = await sendSms(booking.phone, message);
    // 운영자 알림 (실패해도 손님 문자 결과에는 영향 없음)
    const adminResults = await Promise.all(
      ADMIN_PHONES.map((to) => sendSms(to, adminMessage).catch((e) => ({ error: String(e) }))),
    );

    return new Response(JSON.stringify({ success: true, data: smsData, admins: adminResults.length }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
