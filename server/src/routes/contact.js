import { Router } from "express";
import Inquiry from "../models/Inquiry.js";
import { validateContact } from "../middleware/validate.js";

const router = Router();

router.post("/contact", validateContact, async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const inquiry = await Inquiry.create({
      type: "Contact",
      name,
      email,
      phone,
      message,
    });
    res.status(201).json({ success: true, id: inquiry.id });
  } catch (err) {
    console.error("Contact error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/quotes", validateContact, async (req, res) => {
  try {
    const { name, email, phone, location, projectType, budget, message } = req.body;
    const inquiry = await Inquiry.create({
      type: "Quote Request",
      name,
      email,
      phone,
      location,
      project_type: projectType,
      budget,
      message,
    });
    res.status(201).json({ success: true, id: inquiry.id });
  } catch (err) {
    console.error("Quote error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
