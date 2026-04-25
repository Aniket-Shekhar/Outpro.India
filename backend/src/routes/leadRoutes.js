import { Router } from "express";
import { ContactLead } from "../models/ContactLead.js";
import { NewsletterSubscriber } from "../models/NewsletterSubscriber.js";
import { syncLeadToHubSpot, syncLeadToZoho, syncNewsletterToMailchimp } from "../services/integrations.js";

const router = Router();

router.post("/contact", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const lead = await ContactLead.create({ name, email, message });
    await Promise.allSettled([
      syncLeadToHubSpot({ name, email, message }),
      syncLeadToZoho({ source: "contact_form", name, email, message })
    ]);
    return res.status(201).json({ success: true, id: lead._id });
  } catch (error) {
    return next(error);
  }
});

router.post("/newsletter", async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required." });
    }

    await NewsletterSubscriber.updateOne({ email }, { email }, { upsert: true });
    await Promise.allSettled([
      syncNewsletterToMailchimp(email),
      syncLeadToZoho({ source: "newsletter_form", email })
    ]);
    return res.status(201).json({ success: true });
  } catch (error) {
    return next(error);
  }
});

export default router;
