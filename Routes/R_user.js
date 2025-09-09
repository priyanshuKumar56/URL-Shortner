const express = require("express");
const {
  handlepostNewUser,
  handlepostloginUser,
} = require("../controller/C_user");
const router = express.Router();

router.post("/", handlepostNewUser);
router.post("/login", handlepostloginUser);

module.exports = router;
