import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema(
  {
    sender: { type: String, enum: ["lead", "bot", "admin"], required: true },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const conversationSchema = new Schema(
  {
    leadId: { type: Schema.Types.ObjectId, ref: "Lead", required: true, index: true },
    messages: [messageSchema],
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Conversation || mongoose.model("Conversation", conversationSchema);
