import express from "express";
import { adminLogin, getAllProfiles } from "../controllers/adminController.js";
import { adminAuth } from "../Middleware/adminAuth.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/profiles", adminAuth, getAllProfiles);

export default router;
