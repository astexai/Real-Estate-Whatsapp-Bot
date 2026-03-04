import Lead from "@/models/Lead";
import { connectDB } from "@/lib/db";
import { requireAuth } from "@/middleware/auth";
import { successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";

export async function GET(request) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();

    const [
      totalLeads,
      leadsByCity,
      leadsByStatus,
      leadsByBHK,
      recentInquiries,
      interestedLeads,
      convertedLeads,
    ] = await Promise.all([
      Lead.countDocuments(),
      Lead.aggregate([{ $group: { _id: "$city", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Lead.aggregate([{ $group: { _id: "$leadStatus", count: { $sum: 1 } } }]),
      Lead.aggregate([{ $group: { _id: "$preferredBHK", count: { $sum: 1 } } }]),
      Lead.find({}).sort({ createdAt: -1 }).limit(10).lean(),
      Lead.countDocuments({ interested: true }),
      Lead.countDocuments({ leadStatus: "Hot", interested: true }),
    ]);

    return successResponse({
      totalLeads,
      leadsByCity,
      leadsByStatus,
      leadsByBHK,
      recentInquiries,
      interestedLeads,
      conversionRate: totalLeads ? Number(((convertedLeads / totalLeads) * 100).toFixed(2)) : 0,
    });
  });
}
