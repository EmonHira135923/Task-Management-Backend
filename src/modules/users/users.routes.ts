import { Router } from "express";
import * as userController from "./users.controller"

const router = Router()

router.get("/",userController.getAllUsers);
router.post("/",userController.createUser);
router.get("/:id",userController.getUserById);


export const userRoutes = router;