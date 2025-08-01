import express from "express"
import studentRoute from "./routes/student";

const router = express.Router();

router.use("/students",studentRoute)

export default router;