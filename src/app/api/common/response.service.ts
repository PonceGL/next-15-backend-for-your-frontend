import { NextResponse } from "next/server";

export class ResponseService {
  static success<T>(data: T, message: string = "Success") {
    return NextResponse.json(
      {
        success: true,
        data,
        message,
      },
      { status: 200 }
    );
  }

  static error(message: string, status: number = 500, error?: string) {
    return NextResponse.json(
      {
        success: false,
        error: error || "An error occurred",
        message,
      },
      { status }
    );
  }

  static externalApiError(status: number, message: string) {
    return this.error(
      "Failed to fetch data from external API",
      status,
      message
    );
  }

  static internalError() {
    return this.error(
      "An unexpected error occurred",
      500,
      "Internal server error"
    );
  }
}
