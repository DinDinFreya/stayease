import { Router } from "express";

import {
  create,
  list,
  detail,
  remove,
  update,
} from "./hotel.controller";

const router = Router();

router.post("/", create);

router.get("/", list);

router.get("/:id", detail);

router.delete("/:id", remove);

router.patch("/:id", update);

export default router;