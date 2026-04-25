import { Router } from "express";
import { ContactLead } from "../models/ContactLead.js";
import { NewsletterSubscriber } from "../models/NewsletterSubscriber.js";
import { getDBStatus } from "../config/db.js";

const router = Router();

function requireAdminKey(req, res, next) {
  const requiredKey = process.env.ADMIN_API_KEY;
  if (!requiredKey) {
    return res.status(503).json({ success: false, message: "Admin API key is not configured." });
  }

  const providedKey = req.headers["x-admin-key"];
  if (providedKey !== requiredKey) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  return next();
}

router.use(requireAdminKey);

router.get("/db/status", async (req, res) => {
  const [leadCount, subscriberCount] = await Promise.all([
    ContactLead.countDocuments(),
    NewsletterSubscriber.countDocuments()
  ]);

  return res.json({
    success: true,
    mongodb: getDBStatus(),
    collections: {
      contactLeads: leadCount,
      newsletterSubscribers: subscriberCount
    }
  });
});

router.get("/leads", async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page || 1), 1);
    const limit = Math.min(Math.max(Number(req.query.limit || 10), 1), 100);
    const search = String(req.query.search || "").trim();

    const query = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { message: { $regex: search, $options: "i" } }
          ]
        }
      : {};

    const [total, rows] = await Promise.all([
      ContactLead.countDocuments(query),
      ContactLead.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean()
    ]);

    return res.json({
      success: true,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1
      },
      data: rows
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/subscribers", async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page || 1), 1);
    const limit = Math.min(Math.max(Number(req.query.limit || 20), 1), 100);
    const search = String(req.query.search || "").trim();

    const query = search ? { email: { $regex: search, $options: "i" } } : {};

    const [total, rows] = await Promise.all([
      NewsletterSubscriber.countDocuments(query),
      NewsletterSubscriber.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean()
    ]);

    return res.json({
      success: true,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1
      },
      data: rows
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
