import axios from "axios";

export interface Character {
  id: number;
  name: {
    first: string;
    last: string;
  };
  images?: {
    main: string;
  };
  favoriteWine?: Wine;
}

export interface Wine {
  wine: string;
  winery: string;
  location: string;
}

const charactersURL = "https://api.sampleapis.com/futurama/characters";
const winesURL = "https://api.sampleapis.com/wines/reds";

export async function fetchData(): Promise<Character[]> {
  try {
    const [charactersRes, winesRes] = await Promise.all([
      axios.get<Character[]>(charactersURL),
      axios.get<Wine[]>(winesURL),
    ]);

    const characters = charactersRes.data;
    const wines = winesRes.data;

    return characters.map((char) => {
      const randomWine = wines[Math.floor(Math.random() * wines.length)];
      return {
        ...char,
        favoriteWine: randomWine,
      };
    });
  } catch (error) {
    throw new Error(`Fetch error: ${error}`);
  }
}
