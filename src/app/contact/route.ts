import { WHATSAPP_DIGITS } from "@/config/site";

const WHATSAPP_DIRECT_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
  "Hey, I want to live my app"
)}`;

export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: WHATSAPP_DIRECT_URL,
      "Cache-Control": "no-store",
    },
  });
}
