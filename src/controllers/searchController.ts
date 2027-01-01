import { Request, Response } from "express";

const query = `query ($search: String!) {
  Page {
    media(search: $search, type: ANIME) {
      id
      title {
        romaji
        english
        native
      }
    }
  }
}`;

async function getSearchResults(req: Request, res: Response) {
  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: {
        search: req.query.search,
      },
    }),
  });
  const data = await response.json();
  res.json({ success: true, data: data.data.Page.media });
}

export { getSearchResults };
