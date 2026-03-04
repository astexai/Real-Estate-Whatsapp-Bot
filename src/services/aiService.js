import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function parseLeadIntent(message) {
  const prompt = `You are a real-estate lead parser. Return strict JSON with keys: intent, city, location, bhk, budgetMin, budgetMax, responseSummary. Message: ${message}`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.2,
  });

  const content = completion.choices?.[0]?.message?.content || "{}";
  return JSON.parse(content);
}

export async function generatePropertyReply({ message, matchedProperties }) {
  const prompt = `User message: ${message}\nProperties: ${JSON.stringify(
    matchedProperties
  )}\nCreate concise WhatsApp response with best 1-3 options.`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4,
  });

  return completion.choices?.[0]?.message?.content || "Thank you. Our team will contact you soon.";
}
