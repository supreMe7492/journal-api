import { db } from "../prisma/db";
import { AnilistViewer, AnilistToken } from "../model/anilist";

async function createUser(viewer: AnilistViewer, tokenData: AnilistToken) {
  const existingUser = await selectUser(viewer.id);

  const userData = {
    username: viewer.name,
    anilistAccessToken: tokenData.access_token,
    anilistRefreshToken: tokenData.refresh_token,
    accessTokenExpiresAt: BigInt(Date.now() + tokenData.expires_in * 1000),
  };

  if (existingUser) {
    return db.orm.public.User.where({ anilistId: viewer.id }).updateFirst(
      userData,
    );
  }

  return db.orm.public.User.create({
    anilistId: viewer.id,
    ...userData,
  });
}

async function selectUser(aniId: number) {
  return await db.orm.public.User.where({ anilistId: aniId }).first();
}

async function createJournal(
  userId: number,
  animeId: number,
  content?: string | null,
) {
  return await db.orm.public.Journal.create({ userId, animeId, content });
}

async function selectJournal(userId: number, animeId: number) {
  return await db.orm.public.Journal.where({ userId, animeId })
    .select("id", "animeId", "content", "createdAt", "updatedAt")
    .first();
}

async function selectJournals(userId: number) {
  return await db.orm.public.Journal.where({ userId }).all();
}

async function updateJournal(
  userId: number,
  animeId: number,
  content?: string | null,
) {
  return await db.orm.public.Journal.where({ userId, animeId }).updateFirst({
    content,
  });
}

async function deleteJournal(userId: number, animeId: number) {
  return await db.orm.public.Journal.where({ userId, animeId }).deleteFirst();
}

export {
  createUser,
  selectUser,
  createJournal,
  selectJournal,
  selectJournals,
  updateJournal,
  deleteJournal,
};
