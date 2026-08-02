const express = require("express");
const router = express.Router();

const {
  getShows,
  addShow,
} = require("../controllers/showController");

router.get("/", getShows);
router.post("/", addShow);

module.exports = router;