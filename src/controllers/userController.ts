import { Request, Response, NextFunction } from "express";
import { selectUser } from "../db/query";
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
          episodes
          format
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

  res.json({ sucess: true, data: data });
}

export { getUserList };
