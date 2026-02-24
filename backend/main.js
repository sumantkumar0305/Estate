import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./database.js";
import { User, Complaint } from "./model/index.js"; // Check if this folder is 'model' or 'models'
// import authRoutes from "./routes/authRoutes.js";
import authRoutes from "./routes/authRoutes.js"
import facultyRoutes from "./routes/facultyRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import houseRoutes from "./routes/houseRoutes.js";
import allotmentRoutes from "./routes/allotmentRoutes.js";
import residenceRequestRoutes from "./routes/residenceRequestRoutes.js";
import bcrypt from "bcrypt";


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", authRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/houses", houseRoutes);
app.use("/api/allotments", allotmentRoutes);
app.use("/api/residence-requests", residenceRequestRoutes);

const startServer = async () => {
  try {
    const forceSync = process.env.DB_FORCE_SYNC === "true";
    await sequelize.sync(forceSync ? { force: true } : { alter: true });
    console.log("✅ Database synced and connected");

    // Seed a default admin (if not exists)
    const defaultAdminEmail =
      process.env.DEFAULT_ADMIN_EMAIL || "admin@jnu.ac.in";
    const defaultAdminPassword =
      process.env.DEFAULT_ADMIN_PASSWORD || "Admin@12345";

    const existingAdmin = await User.findOne({
      where: { email: defaultAdminEmail },
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(defaultAdminPassword, 10);
      await User.create({
        name: "Estate Admin",
        email: defaultAdminEmail,
        password: hashedPassword,
        role: "admin",
      });
      console.log("✅ Default admin created");
    }

    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Startup Error:", error.message);
  }
};

startServer();