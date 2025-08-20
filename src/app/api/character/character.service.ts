import { CharacterResponse } from "../../types/character";

export class CharacterService {
  private readonly API_URL = "https://rickandmortyapi.com/api/character";

  async getAllCharacters(): Promise<CharacterResponse> {
    const response = await fetch(this.API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  }
}
