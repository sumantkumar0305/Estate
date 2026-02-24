import { fileURLToPath } from "url";
import path from "path";
import dotenv from "dotenv";
import { Sequelize } from "sequelize";

// Recreate __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Now you can safely use __dirname
dotenv.config({ path: path.resolve(__dirname, ".env") });

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false,
  }
);

export default sequelize;