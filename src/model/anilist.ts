export interface AnilistToken {
  token_type: string;
  expires_in: number;
  access_token: string;
  refresh_token: string;
}

export interface AnilistViewer {
  id: number;
  name: string;
}

export interface AnimeList {
  name: string;
  status: string | null;
  entries: {
    id: number;
    status: string;
    progress: number;
    score: number;
    updatedAt: number;
    media: {
      id: number;
      title: {
        romaji: string;
        english: string | null;
      };
      coverImage: {
        large: string;
      };
    };
  }[];
}
