import express from "express";
import auth from "../middleware/authMiddleware.js";
import { addClient, getClients, updateClient, deleteClient } from "../controllers/clientController.js";

const router = express.Router();

router.post("/", auth, addClient);
router.get("/", auth, getClients);
router.put("/:id", auth, updateClient);
router.delete("/:id", auth, deleteClient);

export default router;
