import ProfileInfo from "../models/ProfileInfo.js";
import jwt from "jsonwebtoken";

const ADMIN_EMAIL = "admin@hdfc.com";
const ADMIN_PASSWORD = "admin123"; // change later

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  const token = jwt.sign({ role: "admin" }, "SECRET_KEY", { expiresIn: "1d" });

  return res.json({ success: true, token });
};

export const getAllProfiles = async (req, res) => {
  const data = await ProfileInfo.find();
  return res.json({ success: true, data });
};
