import { Request, Response, NextFunction } from "express";
import config from "../config/config";
import { createUser, selectUser } from "../db/query";

async function checkAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.anilistId) {
    return next();
  }
  const user = await selectUser(req.session.anilistId);

  if (user) {
    return res.json({
      success: true,
      message: "Logged in successfully",
    });
  }

  next();
}
async function getCode(req: Request, res: Response, next: NextFunction) {
  const params = new URLSearchParams({
    client_id: config.aniId,
    redirect_uri: config.redirect,
    response_type: "code",
  });

  const url = `https://anilist.co/api/v2/oauth/authorize?${params}`;

  res.redirect(url);
}

async function getToken(req: Request, res: Response, next: NextFunction) {
  const response = await fetch("https://anilist.co/api/v2/oauth/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      grant_type: "authorization_code",
      client_id: config.aniId,
      client_secret: config.aniSecret,
      redirect_uri: config.redirect, // http://example.com/callback
      code: req.query.code, // The Authorization Code received previously
    }),
  });
  const tokenData = await response.json();

  if (!response.ok || !tokenData.access_token) {
    console.error("Token exchange failed:", tokenData);
    return res.status(400).json({
      message: "AniList authorization failed",
    });
  }

  const query = `{
  Viewer {
    id
    name
  }
}`;

  const accessToken = tokenData.access_token;
  const viewerResponse = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + accessToken,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: query,
    }),
  });

  const viewer = await viewerResponse.json();

  if (!viewerResponse.ok || !viewer.data?.Viewer) {
    console.error("Viewer request failed:", viewer.errors);
    return res.status(400).json({
      message: "Failed to retrieve AniList user",
    });
  }

  const user = await createUser(viewer.data.Viewer, tokenData);
  if (!user) {
    throw new Error("Failed to create or retrieve user");
  }

  req.session.regenerate((err) => {
    if (err) return next(err);

    req.session.userId = user.id;
    req.session.anilistId = user.anilistId;

    req.session.save((err) => {
      if (err) return next(err);

      res.redirect("/auth/anilist");
    });
  });
}

async function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId || !req.session.anilistId) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  next();
}
export { getCode, getToken, checkAuth, requireAuth };
