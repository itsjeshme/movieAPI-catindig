const express = require('express');
const userController = require('../controllers/user');
const { verify , verifyAdmin } = require("../auth");

const router = express.Router();


router.post("/check-email", userController.checkEmailExists);
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);
router.patch(
	"/:userId/set-as-admin",
	 verify, 
	 userController.setAsAdmin
);
router.get("/details", verify, userController.getProfile);


module.exports = router;
