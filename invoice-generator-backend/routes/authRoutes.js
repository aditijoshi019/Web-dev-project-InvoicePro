import express from "express";
import multer from "multer";
import { register, login } from "../controllers/AuthController.js";
import auth from "../middleware/authMiddleware.js";


const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/register", upload.single("logo"), register);
router.post("/login", login);

export default router; // ✅ This line is essential
