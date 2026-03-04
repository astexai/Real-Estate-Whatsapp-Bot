import { connectDB } from "@/lib/db";
import { appendBotReply, upsertLeadFromWhatsApp } from "@/services/leadService";
import { parseLeadIntent, generatePropertyReply } from "@/services/aiService";
import { findMatchingProperties, formatPropertyWhatsAppMessage } from "@/services/propertyService";
import { sendPropertyBundle, sendTextMessage } from "@/services/whatsappService";
import { errorResponse, successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";

function extractWhatsAppMessage(payload) {
  const value = payload?.entry?.[0]?.changes?.[0]?.value;
  const msg = value?.messages?.[0];
  if (!msg) return null;

  return {
    phone: msg.from,
    message: msg.text?.body || "",
    name: value?.contacts?.[0]?.profile?.name || "",
  };
}

export async function GET(request) {
  const searchParams = new URL(request.url).searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }

  return errorResponse("Verification failed", 403);
}

export async function POST(request) {
  return withErrorHandler(async () => {
    await connectDB();
    const payload = await request.json();
    const incoming = extractWhatsAppMessage(payload);
    if (!incoming) return successResponse({ received: true }, "No actionable message");

    const parsed = await parseLeadIntent(incoming.message);

    const lead = await upsertLeadFromWhatsApp({
      phone: incoming.phone,
      name: incoming.name,
      parsedIntent: parsed,
      message: incoming.message,
    });

    const matches = await findMatchingProperties({
      city: parsed.city,
      location: parsed.location,
      bhk: parsed.bhk,
      budgetMin: parsed.budgetMin,
      budgetMax: parsed.budgetMax,
    });

    const aiReply = await generatePropertyReply({ message: incoming.message, matchedProperties: matches });
    await sendTextMessage(incoming.phone, aiReply);
    await appendBotReply(lead._id, aiReply);

    for (const property of matches.slice(0, 3)) {
      await sendTextMessage(incoming.phone, formatPropertyWhatsAppMessage(property));
      await sendPropertyBundle(incoming.phone, property);
    }

    return successResponse({ leadId: lead._id, matches: matches.length }, "Webhook processed");
  });
}
