import dotenv from "dotenv";

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  aniId: string;
  aniSecret: string;
  redirect: string;
  secret: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  aniId: process.env.ANI_ID || "",
  aniSecret: process.env.ANI_SECRET || "",
  redirect: process.env.ANI_REDIRECT || "",
  secret: process.env.SESSION_SECRET || "",
};

export default config;
