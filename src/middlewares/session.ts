import session from "express-session";
import config from "../config/config";
export const sessionMiddleware = session({
  name: "sid",
  secret: config.secret,
  resave: false,
  saveUninitialized: false,

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
  },
});
