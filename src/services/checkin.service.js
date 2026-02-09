const axios = require("axios");

const ACT_ID = "e202102251931481";
const SIGN_URL = "https://sg-hk4e-api.hoyolab.com/event/sol/sign?lang=en-us";
const INFO_URL = `https://sg-hk4e-api.hoyolab.com/event/sol/info?lang=en-us&act_id=${ACT_ID}`;

function buildHeaders() {
  return {
    "Content-Type": "application/json",
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Origin": "https://act.hoyolab.com",
    "Referer": "https://act.hoyolab.com/",
    "Cookie": process.env.GI_COOKIE,
  };
}

async function checkinGI() {
  try {
    // 1️⃣ CALL CHECK-IN
    const signRes = await axios.post(
      SIGN_URL,
      { act_id: ACT_ID },
      { headers: buildHeaders(), timeout: 10000 }
    );

    const { retcode, message } = signRes.data;

    // ❌ Fail thật
    if (retcode !== 0 && retcode !== -5003) {
      return {
        status: "FAIL",
        message: `Check-in lỗi (${retcode}): ${message}`,
      };
    }

    // 2️⃣ LẤY INFO (dù success hay already đều gọi)
    const infoRes = await axios.get(INFO_URL, {
      headers: buildHeaders(),
      timeout: 10000,
    });

    const data = infoRes.data?.data;
    if (!data) {
      return {
        status: "FAIL",
        message: "Check-in OK nhưng không lấy được info",
      };
    }

    // ⚠️ Đã check-in trước đó
    if (retcode === -5003) {
      return {
        status: "ALREADY",
        message: "Hôm nay đã check-in rồi",
        data: {
          today: data.today,
          totalSignDay: data.total_sign_day,
          awards: [],
        },
      };
    }

    // ✅ Check-in mới, có quà
    return {
      status: "SUCCESS",
      message: "Check-in thành công",
      data: {
        today: data.today,
        totalSignDay: data.total_sign_day,
        awards: data.awards || [],
      },
    };

  } catch (err) {
    console.error("[GI CHECKIN ERROR]", err?.response?.data || err.message);

    return {
      status: "FAIL",
      message: "Lỗi gọi HoYoLAB API",
    };
  }
}

module.exports = { checkinGI };
