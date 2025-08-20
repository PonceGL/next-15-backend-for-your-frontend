import { NextRequest } from "next/server";
import { CharacterService } from "./character.service";
import { ResponseService } from "../common/response.service";

export async function GET(request: NextRequest) {
  try {
    const characterService = new CharacterService();
    const data = await characterService.getAllCharacters();

    return ResponseService.success(data, "Characters fetched successfully");
  } catch (error) {
    console.error("API Error:", error);

    if (error instanceof Error && error.message.includes("HTTP error!")) {
      const statusMatch = error.message.match(/status: (\d+)/);
      const status = statusMatch ? parseInt(statusMatch[1]) : 500;

      return ResponseService.externalApiError(status, error.message);
    }

    return ResponseService.internalError();
  }
}
