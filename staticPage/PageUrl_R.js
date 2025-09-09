const express = require("express");
const { checkforAuthoriztion, restictTo } = require("../middleware/auth");
const { handleGeturl, handleAnlatics } = require("../controller/C_url");
const router = express.Router();

router.get("/", checkforAuthoriztion, handleGeturl);
router.get(
  "/anlatic",
  checkforAuthoriztion,
  restictTo(["NORMAL"]),
  handleAnlatics
);
router.get("/signup", (req, res) => {
  res.render("signup.ejs");
});
router.get("/login", (req, res) => {
  res.render("login.ejs");
});
module.exports = router;
