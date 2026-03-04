import Lead from "@/models/Lead";
import { parsePagination } from "@/utils/validators";

export async function listLeads(searchParams) {
  const { page, limit, skip } = parsePagination(searchParams);
  const query = {};

  const city = searchParams.get("city");
  const status = searchParams.get("leadStatus");
  const preferredBHK = searchParams.get("preferredBHK");
  const search = searchParams.get("search");

  if (city) query.city = new RegExp(city, "i");
  if (status) query.leadStatus = status;
  if (preferredBHK) query.preferredBHK = preferredBHK;
  if (search) {
    query.$or = [
      { name: new RegExp(search, "i") },
      { phone: new RegExp(search, "i") },
      { preferredLocation: new RegExp(search, "i") },
    ];
  }

  const [items, total] = await Promise.all([
    Lead.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Lead.countDocuments(query),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}
