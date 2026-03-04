import Property from "@/models/Property";

export async function findMatchingProperties(filters = {}) {
  const query = {};

  if (filters.city) query.city = new RegExp(filters.city, "i");
  if (filters.location) query.location = new RegExp(filters.location, "i");
  if (filters.bhk) query.bhkOptions = { $in: [filters.bhk] };

  if (filters.budgetMin || filters.budgetMax) {
    query.$and = [];
    if (filters.budgetMin) query.$and.push({ "priceRange.max": { $gte: Number(filters.budgetMin) } });
    if (filters.budgetMax) query.$and.push({ "priceRange.min": { $lte: Number(filters.budgetMax) } });
  }

  const properties = await Property.find(query).limit(5).sort({ createdAt: -1 }).lean();
  return properties;
}

export function formatPropertyWhatsAppMessage(property) {
  return `🏢 ${property.projectName}\n📍 ${property.location}, ${property.city}\n💰 ${property.priceRange?.label ||
    `${property.priceRange?.min}-${property.priceRange?.max}`}\n🛏️ ${
    property.bhkOptions?.join(", ") || "N/A"
  }\n🔗 Brochure: ${property.brochureURL || "Available on request"}\n🗺️ Map: ${
    property.googleMapLink || "Available on request"
  }`;
}
