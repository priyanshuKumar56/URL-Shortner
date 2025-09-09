const express = require("express");
const {
  handlepostNewUrl,

  handlegetAnlaticsONE,
} = require("../controller/C_url");
const router = express.Router();

router.route("/").post(handlepostNewUrl);

router.get("/anlytics/:shortUrlId", handlegetAnlaticsONE);

module.exports = router;
