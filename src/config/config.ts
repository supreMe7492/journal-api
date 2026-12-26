import dotenv from "dotenv";

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  aniId: number;
  aniSecret: string;
  redirect: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  aniId: Number(process.env.ANI_ID),
  aniSecret: process.env.ANI_SECRET || "",
  redirect: process.env.ANI_REDIRECT || "",
};

export default config;
