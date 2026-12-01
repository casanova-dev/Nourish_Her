import { Router, type IRouter } from "express";
import { db, contactMessagesTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || name.length > 100 || !emailPattern.test(email) || email.length > 255 || !message || message.length > 10000) {
    return res.status(400).json({ success: false, message: "Please provide a valid name, email, and message." });
  }

  try {
    await db.insert(contactMessagesTable).values({ name, email, message });
    return res.json({ success: true, message: "Message sent successfully." });
  } catch (error) {
    req.log.error({ err: error }, "Contact form error");
    return res.status(500).json({ success: false, message: "Failed to send message." });
  }
});

export default router;
