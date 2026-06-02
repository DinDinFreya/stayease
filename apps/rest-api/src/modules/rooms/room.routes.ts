import { Router } from "express";
import { create, detail, list, remove, update } from "./room.controller";

const router = Router();

router.post("/", create);
router.get("/", list);
router.get("/:id", detail);
router.patch("/:id", update);
router.delete("/:id", remove);

export default router;