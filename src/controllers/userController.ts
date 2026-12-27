import { Request, Response, NextFunction } from "express";
import { selectUser } from "../db/query";
import { AnimeList } from "../model/anilist";
const query = `query ($userId: Int!) {
  MediaListCollection(userId: $userId, type: ANIME) {
    lists {
      name
      status
      entries {
        id
        status
        progress
        score
        updatedAt

        media {
          id
          title {
            romaji
            english
          }
          coverImage {
            large
          }
        }
      }
    }
  }
}`;

async function getUserList(req: Request, res: Response) {
  const user = await selectUser(req.session.anilistId!);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${user.anilistAccessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: {
        userId: user.anilistId,
      },
    }),
  });

  const data = await response.json();
  const lists: AnimeList[] = data.data.MediaListCollection.lists;

  const filteredLists = lists.filter(
    (list) => list.status === "CURRENT" || list.status === "COMPLETED",
  );
  res.json({ sucess: true, data: filteredLists });
}

export { getUserList };
