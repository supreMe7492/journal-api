import session, { type SessionData } from "express-session";
import config from "../config/config";
import { db } from "../prisma/db";

const sessionTtlMs = 1000 * 60 * 60 * 24 * 7;

type PrismaJsonValue =
  | string
  | number
  | boolean
  | readonly PrismaJsonValue[]
  | { readonly [key: string]: PrismaJsonValue }
  | null;
type PrismaJsonObject = { readonly [key: string]: PrismaJsonValue };

function isPrismaJsonValue(value: unknown): value is PrismaJsonValue {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean" ||
    (typeof value === "number" && Number.isFinite(value))
  ) {
    return true;
  }
  if (Array.isArray(value)) return value.every(isPrismaJsonValue);
  if (typeof value !== "object") return false;
  return Object.values(value).every(isPrismaJsonValue);
}

function isPrismaJsonObject(value: unknown): value is PrismaJsonObject {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    isPrismaJsonValue(value)
  );
}

function serializeSession(sessionData: SessionData): PrismaJsonObject {
  const serialized = JSON.stringify(sessionData);
  if (!serialized) throw new Error("Failed to serialize session data");

  const value: unknown = JSON.parse(serialized);
  if (!isPrismaJsonObject(value)) {
    throw new Error("Serialized session data is not a JSON object");
  }
  return value;
}

function isSessionData(value: unknown): value is SessionData {
  if (!isPrismaJsonObject(value) || !isPrismaJsonObject(value.cookie)) {
    return false;
  }
  const originalMaxAge = value.cookie.originalMaxAge;
  return originalMaxAge === null || typeof originalMaxAge === "number";
}

function getExpiry(sessionData: SessionData): Date {
  return (
    sessionData.cookie.expires ??
    new Date(Date.now() + (sessionData.cookie.maxAge ?? sessionTtlMs))
  );
}

class PrismaSessionStore extends session.Store {
  constructor() {
    super();
    this.on("error", (error: unknown) => {
      console.error("Prisma session store error:", error);
    });
  }

  get(
    sid: string,
    callback: (err: unknown, session?: SessionData | null) => void,
  ) {
    db.orm.public.Session.where({ sid })
      .first()
      .then(async (stored) => {
        if (!stored) return null;
        if (stored.expire.getTime() <= Date.now()) {
          await db.orm.public.Session.where({ sid }).deleteFirst();
          return null;
        }
        if (!isSessionData(stored.sess)) {
          throw new Error(`Invalid session data found for session ${sid}`);
        }
        return stored.sess;
      })
      .then(
        (sessionData) => callback(null, sessionData),
        (error: unknown) => callback(error),
      );
  }

  set(sid: string, sessionData: SessionData, callback?: (err?: unknown) => void) {
    let serializedSession: PrismaJsonObject;
    try {
      serializedSession = serializeSession(sessionData);
    } catch (error) {
      if (callback) callback(error);
      else this.emit("error", error);
      return;
    }

    const expire = getExpiry(sessionData);
    db.orm.public.Session.upsert({
      create: { sid, sess: serializedSession, expire },
      update: { sess: serializedSession, expire },
    }).then(
      () => callback?.(),
      (error: unknown) =>
        callback ? callback(error) : this.emit("error", error),
    );
  }

  destroy(sid: string, callback?: (err?: unknown) => void) {
    db.orm.public.Session.where({ sid }).deleteFirst().then(
      () => callback?.(),
      (error: unknown) =>
        callback ? callback(error) : this.emit("error", error),
    );
  }

  touch(sid: string, sessionData: SessionData, callback?: () => void) {
    db.orm.public.Session.where({ sid })
      .updateFirst({ expire: getExpiry(sessionData) })
      .then(
        () => callback?.(),
        (error: unknown) => this.emit("error", error),
      );
  }
}

export const sessionMiddleware = session({
  name: "sid",
  secret: config.secret,
  resave: false,
  saveUninitialized: false,
  store: new PrismaSessionStore(),

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: sessionTtlMs,
  },
});
