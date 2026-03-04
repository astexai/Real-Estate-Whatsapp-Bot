import mongoose, { Schema } from "mongoose";

const propertySchema = new Schema(
  {
    projectName: { type: String, required: true, index: "text" },
    builderName: { type: String, default: "" },
    city: { type: String, required: true, index: true },
    location: { type: String, required: true, index: true },
    bhkOptions: [{ type: String, index: true }],
    priceRange: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: 0 },
      label: { type: String, default: "" },
    },
    description: { type: String, default: "" },
    amenities: [{ type: String }],
    googleMapLink: { type: String, default: "" },
    brochureURL: { type: String, default: "" },
    images: [{ type: String }],
    videos: [{ type: String }],
  },
  { timestamps: true }
);

propertySchema.index({ city: 1, location: 1, "priceRange.min": 1, "priceRange.max": 1 });

export default mongoose.models.Property || mongoose.model("Property", propertySchema);
