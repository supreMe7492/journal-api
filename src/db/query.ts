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
export { createUser, selectUser };
