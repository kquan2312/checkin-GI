const cron = require("node-cron");
const { checkinGI } = require("../services/checkin.service");

function startCheckinCron() {
  cron.schedule(
    // "*/1 * * * *", // ⏱ mỗi phút
    "1 23 * * *", // 23:01 mỗi ngày
    async () => {
      const now = new Date();

      console.log("==================================");
      console.log("[CRON] ⏰ Triggered");
      console.log("[CRON] Local time (VN):", now.toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
      }));
      console.log("[CRON] UTC time:", now.toISOString());

      const result = await checkinGI();

      switch (result.status) {
        case "SUCCESS":
          console.log("[CRON] ✅ CHECKIN SUCCESS");
          console.log("[CRON] 🎁 Awards:", result.data.awards);
          break;

        case "ALREADY":
          console.log("[CRON] ⚠️ ALREADY CHECKED IN");
          console.log("[CRON] 🔥 Total days:", result.data.totalSignDay);
          break;

        case "FAIL":
          console.error("[CRON] ❌ CHECKIN FAIL");
          console.error("[CRON] Reason:", result.message);
          break;
      }

      console.log("==================================\n");
    },
    {
      timezone: "Asia/Ho_Chi_Minh",
    }
  );

  console.log("[CRON] 🧪 Test mode: chạy mỗi phút (Asia/Ho_Chi_Minh)");
}

module.exports = { startCheckinCron };
