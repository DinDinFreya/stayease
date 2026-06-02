import { Router } from "express";
import {
  create,
  list,
  detail,
  cancel,
} from "./booking.controller";

const router = Router();

router.post("/", create);

router.get("/", list);

router.get("/:id", detail);

router.patch("/:id/cancel", cancel);

export default router;