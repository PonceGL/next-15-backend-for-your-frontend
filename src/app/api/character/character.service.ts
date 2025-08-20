import { CharacterResponse, Character } from "../../types/character";

export class CharacterService {
  private readonly BASE_URL = "https://rickandmortyapi.com/api/character";

  async getAllCharacters(): Promise<CharacterResponse> {
    const response = await fetch(this.BASE_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }

  async getCharacterById(id: number): Promise<Character> {
    const response = await fetch(`${this.BASE_URL}/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }
}
