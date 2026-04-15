const express = require("express");
const router = express.Router();
const userController= require("../controllers/userController");

router.post("/", userController.createTask);
router.get("/", userController.getTasks);
router.get("/:id", userController.getTaskById);
router.put("/:id",userController.updateTask);
router.delete("/:id", userController.deleteTask);

module.exports = router;