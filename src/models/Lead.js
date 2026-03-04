import mongoose, { Schema } from "mongoose";

const conversationEntry = new Schema(
  {
    message: String,
    sender: { type: String, enum: ["lead", "bot", "admin"], default: "lead" },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const leadSchema = new Schema(
  {
    name: { type: String, default: "" },
    phone: { type: String, required: true, unique: true, index: true },
    city: { type: String, default: "", index: true },
    preferredLocation: { type: String, default: "", index: true },
    preferredBHK: { type: String, default: "", index: true },
    budget: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: 0 },
      label: { type: String, default: "" },
    },
    interested: { type: Boolean, default: false, index: true },
    leadStatus: { type: String, enum: ["Hot", "Warm", "Cold"], default: "Cold", index: true },
    notes: { type: String, default: "" },
    source: { type: String, default: "whatsapp" },
    conversationHistory: [conversationEntry],
    interestLevel: { type: Number, default: 0 },
  },
  { timestamps: true }
);

leadSchema.index({ city: 1, preferredLocation: 1, preferredBHK: 1 });

export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);
