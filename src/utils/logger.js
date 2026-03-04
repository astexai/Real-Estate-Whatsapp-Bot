export function logRequest(request, metadata = {}) {
  const payload = {
    method: request.method,
    url: request.url,
    ip: request.headers.get("x-forwarded-for") || "unknown",
    userAgent: request.headers.get("user-agent") || "unknown",
    timestamp: new Date().toISOString(),
    ...metadata,
  };

  // eslint-disable-next-line no-console
  console.info("[API_REQUEST]", JSON.stringify(payload));
}
