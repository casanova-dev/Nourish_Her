import { Router, type IRouter } from "express";
import { SaveCycleBody } from "@workspace/api-zod";
import { db, cycleDataTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/cycle", async (req, res) => {
  const parsed = SaveCycleBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: "A valid cycle date is required." });
  }

  try {
    await db.insert(cycleDataTable).values({
      cycleDate: parsed.data.cycleDate.toISOString().slice(0, 10),
    });
    return res.json({ success: true, message: "Cycle date saved successfully." });
  } catch (error) {
    req.log.error({ err: error }, "Cycle data error");
    return res.status(500).json({ success: false, message: "Failed to save cycle date." });
  }
});

export default router;
