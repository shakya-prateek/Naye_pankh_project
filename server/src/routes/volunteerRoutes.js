import { Router } from "express";
import {
  deleteVolunteer,
  getVolunteerById,
  getVolunteers,
  registerVolunteer,
  updateVolunteerStatus,
} from "../controllers/volunteerController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post("/register", registerVolunteer);
router.get("/", protect, getVolunteers);
router.get("/:id", protect, getVolunteerById);
router.patch("/:id/status", protect, updateVolunteerStatus);
router.delete("/:id", protect, deleteVolunteer);

export default router;
