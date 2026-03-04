export function validateRequiredFields(payload, fields) {
  const errors = [];

  for (const field of fields) {
    if (payload[field] === undefined || payload[field] === null || payload[field] === "") {
      errors.push(`${field} is required`);
    }
  }

  return errors;
}

export function parsePagination(searchParams) {
  const page = Math.max(parseInt(searchParams.get("page") || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}
