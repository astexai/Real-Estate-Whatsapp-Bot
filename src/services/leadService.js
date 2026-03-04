import Conversation from "@/models/Conversation";
import Lead from "@/models/Lead";

function scoreLead(data) {
  let score = 0;
  if (data.budget?.min || data.budget?.max) score += 40;
  if (data.preferredLocation) score += 20;
  if (data.preferredBHK) score += 20;
  if (data.city) score += 20;

  if (score >= 75) return { score, status: "Hot" };
  if (score >= 45) return { score, status: "Warm" };
  return { score, status: "Cold" };
}

export async function upsertLeadFromWhatsApp({ phone, name, source = "whatsapp", parsedIntent, message }) {
  const lead = await Lead.findOne({ phone });

  const payload = {
    name: name || lead?.name || "",
    phone,
    source,
    city: parsedIntent?.city || lead?.city || "",
    preferredLocation: parsedIntent?.location || lead?.preferredLocation || "",
    preferredBHK: parsedIntent?.bhk || lead?.preferredBHK || "",
    budget: {
      min: Number(parsedIntent?.budgetMin || lead?.budget?.min || 0),
      max: Number(parsedIntent?.budgetMax || lead?.budget?.max || 0),
      label:
        lead?.budget?.label ||
        (parsedIntent?.budgetMin || parsedIntent?.budgetMax
          ? `${parsedIntent?.budgetMin || 0}-${parsedIntent?.budgetMax || 0}`
          : ""),
    },
  };

  const qualification = scoreLead(payload);

  const updatedLead = await Lead.findOneAndUpdate(
    { phone },
    {
      ...payload,
      interestLevel: qualification.score,
      leadStatus: qualification.status,
      interested: qualification.status !== "Cold",
      $push: {
        conversationHistory: {
          message,
          sender: "lead",
          timestamp: new Date(),
        },
      },
    },
    { new: true, upsert: true }
  );

  await Conversation.findOneAndUpdate(
    { leadId: updatedLead._id },
    {
      $push: {
        messages: {
          sender: "lead",
          message,
          timestamp: new Date(),
        },
      },
      timestamp: new Date(),
    },
    { upsert: true, new: true }
  );

  return updatedLead;
}

export async function appendBotReply(leadId, message) {
  await Lead.findByIdAndUpdate(leadId, {
    $push: {
      conversationHistory: {
        message,
        sender: "bot",
        timestamp: new Date(),
      },
    },
  });

  await Conversation.findOneAndUpdate(
    { leadId },
    {
      $push: {
        messages: {
          sender: "bot",
          message,
          timestamp: new Date(),
        },
      },
      timestamp: new Date(),
    },
    { upsert: true }
  );
}
