import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin", enum: ["admin", "manager"] },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
