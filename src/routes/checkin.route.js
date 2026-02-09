const express = require("express");
const router = express.Router();
const { checkinGI } = require("../services/checkin.service");

router.post("/checkin", async (req, res) => {
  const result = await checkinGI();

  switch (result.status) {
    case "SUCCESS":
      return res.json({
        success: true,
        type: "CHECKIN_SUCCESS",
        message: result.message,
        data: result.data,
      });

    case "ALREADY":
      return res.json({
        success: true,
        type: "ALREADY_CHECKED_IN",
        message: result.message,
        data: result.data,
      });

    case "FAIL":
    default:
      return res.status(500).json({
        success: false,
        type: "CHECKIN_FAIL",
        message: result.message,
      });
  }
});

module.exports = router;
