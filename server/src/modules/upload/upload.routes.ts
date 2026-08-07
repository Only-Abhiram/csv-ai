import { Router } from "express";
import { uploadCsv } from "./upload.controller";
import { upload } from "../../middleware/upload.middleware";

const router = Router();

router.post("/", upload.single("file"), uploadCsv);

export default router;