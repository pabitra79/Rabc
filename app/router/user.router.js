const router = require("express").Router();

const AllUserController = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", AllUserController.register);
router.post("/login", AllUserController.login);

router.get("/logout", authMiddleware, AllUserController.logout);

module.exports = router;
