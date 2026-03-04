import { NextResponse } from "next/server";

export function successResponse(data, message = "Success", status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function errorResponse(message = "Something went wrong", status = 500, errors) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors: errors || null,
    },
    { status }
  );
}
