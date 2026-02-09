const express = require("express");
const checkinRouter = require("./routes/checkin.route");
const { startCheckinCron } = require("./cron/checkin.cron");


const app = express();
app.use(express.json());

app.use("/api", checkinRouter);
// 🚀 bật cron
startCheckinCron();
module.exports = app;
