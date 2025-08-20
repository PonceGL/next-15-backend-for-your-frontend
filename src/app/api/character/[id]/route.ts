import { NextRequest } from "next/server";
import { CharacterService } from "../character.service";
import { ResponseService } from "../../common/response.service";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id) || id <= 0) {
      return ResponseService.error(
        "Invalid character ID. ID must be a positive number.",
        400,
        "Bad Request"
      );
    }

    const characterService = new CharacterService();
    const data = await characterService.getCharacterById(id);

    return ResponseService.success(
      data,
      "Character fetched successfully"
    );

  } catch (error) {
    console.error("API Error:", error);

    if (error instanceof Error && error.message.includes("HTTP error!")) {
      const statusMatch = error.message.match(/status: (\d+)/);
      const status = statusMatch ? parseInt(statusMatch[1]) : 500;

      if (status === 404) {
        return ResponseService.error(
          "Character not found",
          404,
          "Not Found"
        );
      }

      return ResponseService.externalApiError(status, error.message);
    }

    return ResponseService.internalError();
  }
}
