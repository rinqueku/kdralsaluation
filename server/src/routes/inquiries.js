import { Router } from "express";
import { Op } from "sequelize";
import Inquiry from "../models/Inquiry.js";
import { authenticate } from "../middleware/auth.js";
import { validateStatusUpdate } from "../middleware/validate.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  try {
    const { status, type, q, sort, page = "1", limit = "50" } = req.query;
    const where = {};

    if (status && status !== "All") where.status = status;
    if (type && type !== "All") where.type = type;

    if (q) {
      where[Op.or] = [
        { name: { [Op.like]: `%${q}%` } },
        { email: { [Op.like]: `%${q}%` } },
      ];
    }

    const order = sort === "oldest" ? [["createdAt", "ASC"]] : [["createdAt", "DESC"]];
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { rows, count } = await Inquiry.findAndCountAll({
      where,
      order,
      offset,
      limit: parseInt(limit),
    });

    res.json({ inquiries: rows, total: count });
  } catch (err) {
    console.error("List inquiries error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const inquiry = await Inquiry.findByPk(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ error: "Inquiry not found" });
    }
    res.json(inquiry);
  } catch (err) {
    console.error("Get inquiry error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id/status", validateStatusUpdate, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByPk(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ error: "Inquiry not found" });
    }

    inquiry.status = req.body.status;
    await inquiry.save();

    res.json(inquiry);
  } catch (err) {
    console.error("Update status error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id/notes", async (req, res) => {
  try {
    const inquiry = await Inquiry.findByPk(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ error: "Inquiry not found" });
    }

    inquiry.notes = req.body.notes;
    await inquiry.save();

    res.json(inquiry);
  } catch (err) {
    console.error("Save notes error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
