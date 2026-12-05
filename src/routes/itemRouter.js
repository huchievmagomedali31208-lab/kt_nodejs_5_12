import { Router } from "express";
import itemController from "../controllers/itemController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/" , itemController.getItems)
router.get("/:id" , itemController.getItem)
router.post("/" , auth.authUser , itemController.createItem)
router.patch("/:id" , auth.authUser , itemController.patchItem)
router.delete("/:id" , auth.authUser , itemController.deleteItem)

export default router;
