const META_BASE = "https://graph.facebook.com/v20.0";

async function sendWhatsAppPayload(payload) {
  const res = await fetch(`${META_BASE}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WhatsApp send failed: ${text}`);
  }

  return res.json();
}

export function sendTextMessage(to, body) {
  return sendWhatsAppPayload({
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body },
  });
}

export function sendMediaMessage(to, link, type = "image", caption = "") {
  return sendWhatsAppPayload({
    messaging_product: "whatsapp",
    to,
    type,
    [type]: {
      link,
      caption,
    },
  });
}

export function sendLocationMessage(to, latitude, longitude, name, address) {
  return sendWhatsAppPayload({
    messaging_product: "whatsapp",
    to,
    type: "location",
    location: { latitude, longitude, name, address },
  });
}

export async function sendPropertyBundle(to, property) {
  const summary = `🏢 ${property.projectName}\n📍 ${property.location}, ${property.city}\n💰 ${property.priceRange?.label || "Price on request"}`;
  await sendTextMessage(to, summary);

  if (property.images?.length) {
    await sendMediaMessage(to, property.images[0], "image", property.projectName);
  }

  if (property.videos?.length) {
    await sendMediaMessage(to, property.videos[0], "video", `${property.projectName} walkthrough`);
  }

  if (property.brochureURL) {
    await sendMediaMessage(to, property.brochureURL, "document", `${property.projectName} brochure`);
  }

  if (property.googleMapLink) {
    await sendTextMessage(to, `Google Maps location: ${property.googleMapLink}`);
  }
}

export function sendFollowupMessage(to, leadStatus) {
  const map = {
    Hot: "Thanks for your interest! Want to schedule a site visit this week?",
    Warm: "Would you like more options within your preferred budget and area?",
    Cold: "We have new inventory updates. Reply with city + budget for recommendations.",
  };

  return sendTextMessage(to, map[leadStatus] || map.Cold);
}
