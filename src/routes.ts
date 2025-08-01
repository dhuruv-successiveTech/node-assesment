import express from "express"
import studentRoute from "./routes/student";
import authRoute from "./routes/auth";

const router = express.Router();

router.use("/students",studentRoute)
router.use("/auth",authRoute)

export default router;